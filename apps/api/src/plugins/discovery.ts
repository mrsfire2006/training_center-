import Bonjour from "bonjour-service";
import si from "systeminformation";

const PUBLISH_TIMEOUT_MS = 10_000;

function isPrivateIPv4(ip: string): boolean {
  const parts = ip.split(".").map(Number);

  if (
    parts.length !== 4 ||
    parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)
  ) {
    return false;
  }

  const [a, b] = parts;

  return (
    a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)
  );
}

async function getLanIPv4(): Promise<{
  ip: string;
  interfaceName: string;
}> {
  const interfaces = await si.networkInterfaces();

  const candidates = interfaces.filter(
    (network) =>
      !network.internal &&
      network.operstate !== "down" &&
      isPrivateIPv4(network.ip4),
  );

  const configuredInterface = process.env.DISCOVERY_INTERFACE?.trim();

  let selectedInterface: (typeof candidates)[number] | undefined;

  if (configuredInterface) {
    const matches = candidates.filter(
      (network) =>
        network.iface === configuredInterface ||
        network.ifaceName === configuredInterface,
    );

    if (matches.length !== 1) {
      throw new Error(
        matches.length === 0
          ? `Network interface "${configuredInterface}" was not found or has no usable IPv4 address.`
          : `Network interface "${configuredInterface}" has multiple IPv4 addresses. Selection is ambiguous.`,
      );
    }

    selectedInterface = matches[0];
  } else {
    const physicalInterfaces = candidates.filter(
      (network) => network.virtual !== true,
    );

    const defaultInterfaces = physicalInterfaces.filter(
      (network) => network.default,
    );

    if (defaultInterfaces.length === 1) {
      selectedInterface = defaultInterfaces[0];
    } else if (
      defaultInterfaces.length === 0 &&
      physicalInterfaces.length === 1
    ) {
      // No default interface was reported, but only one
      // eligible physical interface exists.
      selectedInterface = physicalInterfaces[0];
    } else {
      const available = interfaces
        .filter((network) => !network.internal && network.ip4)
        .map(
          (network) => `${network.ifaceName || network.iface} (${network.ip4})`,
        )
        .join(", ");

      throw new Error(
        `Cannot determine the LAN interface automatically. ` +
          `Set DISCOVERY_INTERFACE. Available interfaces: ${available || "none"}`,
      );
    }
  }

  return {
    ip: selectedInterface.ip4,
    interfaceName: selectedInterface.ifaceName || selectedInterface.iface,
  };
}

export async function startDiscovery(
  port: number,
): Promise<() => Promise<void>> {
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid discovery port: ${port}`);
  }

  const { ip, interfaceName } = await getLanIPv4();

  const bonjour = new Bonjour({}, (error: Error) => {
    console.error("Bonjour mDNS error:", error);
  });

  let service: ReturnType<typeof bonjour.publish>;

  try {
    service = bonjour.publish({
      name: "Training Center",
      type: "training-center",
      protocol: "tcp",
      port,
      host: ip,
      disableIPv6: true,
    });
  } catch (error) {
    bonjour.destroy();
    throw error;
  }

  let stopPromise: Promise<void> | undefined;

  const stop = (): Promise<void> => {
    if (!stopPromise) {
      stopPromise = new Promise<void>((resolve, reject) => {
        try {
          service.stop(() => {
            try {
              bonjour.destroy();
              resolve();
            } catch (error) {
              reject(error);
            }
          });
        } catch (error) {
          bonjour.destroy();
          reject(error);
        }
      });
    }

    return stopPromise;
  };

  try {
    await new Promise<void>((resolve, reject) => {
      let settled = false;
      let timeout: ReturnType<typeof setTimeout>;

      const finish = (error?: Error) => {
        if (settled) return;

        settled = true;
        clearTimeout(timeout);

        service.removeListener("up", onUp);

        if (error) {
          service.removeListener("error", onError);
          reject(error);
        } else {
          resolve();
        }
      };

      const onUp = () => {
        finish();
      };

      const onError = (error: Error) => {
        console.error("Bonjour service error:", error);

        if (!settled) {
          finish(error);
        }
      };

      timeout = setTimeout(() => {
        finish(new Error("Bonjour publishing timed out."));
      }, PUBLISH_TIMEOUT_MS);

      service.on("up", onUp);
      service.on("error", onError);

      // Account for the possibility that publication completed
      // before the event listeners were attached.
      if (service.published) {
        finish();
      }
    });
  } catch (error) {
    await stop();
    throw error;
  }

  console.log(
    `Bonjour published on ${interfaceName} (${ip}): http://${ip}:${port}`,
  );

  return stop;
}
