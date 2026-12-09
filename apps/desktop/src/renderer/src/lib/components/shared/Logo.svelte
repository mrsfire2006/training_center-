<script lang="ts">
  import { GraduationCap } from '@lucide/svelte'
  import { navigate } from '../../../../../../.router/router'
  import { cn } from 'cn'
  type Props = {
    active?: boolean
    isMobile?: boolean
  }
  let { active = true, isMobile = false }: Props = $props()
</script>

<button
  onclick={() => {
    if (active) {
      navigate('/')
    }
  }}
  class={cn('relative z-10 flex w-fit items-center gap-3', isMobile ? 'lg:hidden' : '')}
>
  <div
    class="flex size-13 items-center justify-center rounded-2xl bg-primary text-primary-foreground"
  >
    <GraduationCap size={29} strokeWidth={1.8} />
  </div>

  <div>
    {#if isMobile}
      <div class="flex flex-col gap-0.5">
        <div class="text-[15px] font-extrabold leading-relaxed tracking-tight text-foreground">
          مركز تدريب علوم الحاسب الآلي
        </div>
        <div class="text-[11px] font-medium leading-relaxed text-muted-foreground">
          وتكنولوجيا المعلومات واللغات
        </div>
      </div>
    {:else}
      <div class="flex flex-col gap-1">
        <div class="text-[18px] font-extrabold leading-relaxed tracking-tight text-white">
          مركز تدريب علوم الحاسب الآلي
        </div>
        <div class="text-[11px] font-medium tracking-wide text-sidebar-foreground/65">
          وتكنولوجيا المعلومات واللغات
        </div>
      </div>
    {/if}
  </div>
</button>
