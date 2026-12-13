<script lang="ts">
  import Logo from '$lib/components/shared/Logo.svelte'
  import { navigate, p } from '../../../../../../.router/router'
  import {
    ArrowLeft,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    ShieldCheck,
    BookOpen,
    Users,
    ChartNoAxesCombined,
    LoaderCircle,
    AlertCircle,
    Check
  } from '@lucide/svelte'

  let email = $state('')
  let password = $state('')

  let showPassword = $state(false)
  let isSubmitting = $state(false)
  let errorMessage = $state('')
  let rememberMe = $state(false)
  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()

    if (isSubmitting) return

    errorMessage = ''

    if (!email.trim() || !password) {
      errorMessage = 'يرجى إدخال البريد الإلكتروني وكلمة المرور.'
      return
    }

    isSubmitting = true

    try {
      // Connect to your real authentication API here.
      const result = await window.auth.signIn({
        email: email.trim(),
        password,
        rememberMe
      })

      if (result.error) {
        errorMessage = result.error.message || 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
        return
      }

      await navigate('/dashboard')
    } catch (error) {
      errorMessage =
        error instanceof Error ? error.message : 'تعذر تسجيل الدخول. يرجى المحاولة مرة أخرى.'
    } finally {
      isSubmitting = false
    }
  }
</script>

<svelte:head>
  <title>تسجيل الدخول | أُفُق للتدريب</title>
  <meta name="description" content="تسجيل الدخول إلى نظام إدارة أُفُق للتدريب." />
</svelte:head>

<main
  dir="rtl"
  class="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8"
>
  <!-- Background decoration -->
  <div
    class="pointer-events-none absolute -right-40 -top-40 size-96 rounded-full bg-primary/5 blur-3xl"
  ></div>

  <div
    class="pointer-events-none absolute -bottom-40 -left-40 size-96 rounded-full bg-primary/5 blur-3xl"
  ></div>

  <!-- Main container -->
  <div
    class="relative grid w-full max-w-6xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-black/4 lg:min-h-175 lg:grid-cols-[1.05fr_.95fr]"
  >
    <!-- Login section -->
    <section class="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14 xl:px-20">
      <div class="w-full max-w-md">
        <!-- Mobile logo -->
        <!-- <a href={p('/')} class="mb-12 flex items-center gap-3 lg:hidden">
          <div
            class="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground"
          >
            <GraduationCap size={26} strokeWidth={1.8} />
          </div>

          <div>
            <div class="text-xl font-extrabold tracking-tight text-foreground">أُفُق</div>
            <div class="text-[11px] font-medium text-muted-foreground">للتدريب</div>
          </div>
        </a> -->
        <Logo isMobile={true} />

        <!-- Heading -->
        <div>
          <div
            class="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-[11px] font-bold text-primary"
          >
            <span class="size-1.5 rounded-full bg-primary"></span>
            بوابة إدارة المركز
          </div>

          <h1 class="text-3xl font-extrabold tracking-tight text-foreground sm:text-[38px]">
            مرحباً بعودتك
          </h1>

          <p class="mt-3 text-sm leading-7 text-muted-foreground">
            سجّل الدخول إلى حسابك لمتابعة وإدارة أعمال مركز أُفُق للتدريب.
          </p>
        </div>

        <!-- Form -->
        <form class="mt-9 space-y-5" onsubmit={handleSubmit}>
          <!-- Email -->
          <div class="space-y-2">
            <label for="email" class="block text-[13px] font-bold text-foreground">
              البريد الإلكتروني
            </label>

            <div class="group relative">
              <Mail
                size={18}
                strokeWidth={1.7}
                class="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
              />

              <input
                id="email"
                bind:value={email}
                type="email"
                name="email"
                placeholder="name@example.com"
                autocomplete="username"
                required
                disabled={isSubmitting}
                class="h-13 w-full rounded-xl border border-input bg-background pr-12 pl-4 text-[13px] text-foreground outline-none transition-all placeholder:text-muted-foreground/65 hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:opacity-60"
              />
            </div>
          </div>

          <!-- Password -->
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <label for="password" class="text-[13px] font-bold text-foreground">
                كلمة المرور
              </label>
            </div>

            <div class="group relative">
              <LockKeyhole
                size={18}
                strokeWidth={1.7}
                class="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
              />

              <input
                id="password"
                bind:value={password}
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="أدخل كلمة المرور"
                autocomplete="current-password"
                required
                disabled={isSubmitting}
                class="h-13 w-full rounded-xl border border-input bg-background pr-12 pl-12 text-[13px] text-foreground outline-none transition-all placeholder:text-muted-foreground/65 hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:opacity-60"
              />

              <button
                type="button"
                disabled={isSubmitting}
                onclick={() => (showPassword = !showPassword)}
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                class="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-primary"
              >
                {#if showPassword}
                  <EyeOff size={18} strokeWidth={1.7} />
                {:else}
                  <Eye size={18} strokeWidth={1.7} />
                {/if}
              </button>
            </div>
            <div class="flex items-center justify-between">
              <label
                for="remember-me"
                class="group flex cursor-pointer items-center gap-2.5 select-none"
              >
                <input
                  id="remember-me"
                  type="checkbox"
                  bind:checked={rememberMe}
                  disabled={isSubmitting}
                  class="peer sr-only"
                />

                <span
                  class="flex size-[18px] items-center justify-center rounded-[5px] border border-input bg-background text-transparent transition-all duration-200 peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-4 peer-focus-visible:ring-primary/15 peer-disabled:opacity-50 group-hover:border-primary/60"
                >
                  <Check size={12} strokeWidth={3} />
                </span>

                <span
                  class="text-[12px] font-medium text-muted-foreground transition-colors group-hover:text-foreground peer-checked:text-foreground"
                >
                  تذكرني
                </span>
              </label>

              <span class="text-[11px] text-muted-foreground/70"> Remember me </span>
            </div>
          </div>

          <!-- Error -->
          {#if errorMessage}
            <div
              role="alert"
              class="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-[12px] leading-6 text-destructive"
            >
              <AlertCircle size={18} class="mt-0.5 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          {/if}

          <!-- Submit -->
          <button
            type="submit"
            disabled={isSubmitting}
            class="group flex h-13 w-full items-center justify-between rounded-xl bg-primary px-5 text-[13px] font-bold text-primary-foreground shadow-lg shadow-primary/15 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            <span>
              {isSubmitting ? 'جارٍ تسجيل الدخول...' : 'تسجيل الدخول'}
            </span>

            {#if isSubmitting}
              <LoaderCircle size={19} class="animate-spin" />
            {:else}
              <ArrowLeft size={19} class="transition-transform group-hover:-translate-x-1" />
            {/if}
          </button>
        </form>

        <!-- Register -->
        <div class="mt-8 border-t border-border pt-6 text-center">
          <p class="text-[12px] text-muted-foreground">
            ليس لديك حساب؟

            <a
              href={p('/auth/register')}
              class="mr-1 font-bold text-primary underline-offset-4 transition-colors hover:underline"
            >
              إنشاء حساب جديد
            </a>
          </p>
        </div>

        <!-- Security -->
        <div class="mt-9 flex items-center justify-center gap-2 text-[10px] text-muted-foreground">
          <ShieldCheck size={15} />
          <span>اتصال آمن لإدارة حسابك وبيانات المركز</span>
        </div>
      </div>
    </section>

    <!-- Branding panel -->
    <aside
      class="relative hidden flex-col justify-between overflow-hidden bg-sidebar p-10 text-sidebar-foreground lg:flex xl:p-14"
    >
      <!-- Decorative circles -->
      <div
        class="pointer-events-none absolute -right-36 -top-36 size-107.5 rounded-full border border-white/[0.07]"
      ></div>

      <div
        class="pointer-events-none absolute -right-20 -top-20 size-75 rounded-full border border-white/[0.07]"
      ></div>

      <div
        class="pointer-events-none absolute -bottom-52 -left-32 size-117.5 rounded-full border border-white/[0.07]"
      ></div>

      <!-- Logo -->

      <!-- <a href={p('/')} class="relative z-10 flex w-fit items-center gap-3">
        <div
          class="flex size-13 items-center justify-center rounded-2xl bg-primary text-primary-foreground"
        >
          <GraduationCap size={29} strokeWidth={1.8} />
        </div>

        <div>
          <div class="text-[25px] font-extrabold tracking-tight text-white">أُفُق</div>
          <div class="text-[11px] font-medium tracking-wide text-sidebar-foreground/65">
            للتدريب
          </div>
        </div>
      </a> -->
      <Logo />
      <!-- Main content -->
      <div class="relative z-10 my-12">
        <div
          class="mb-6 flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-primary"
        >
          <BookOpen size={24} strokeWidth={1.7} />
        </div>

        <span class="text-[11px] font-bold tracking-[0.15em] text-primary">
          OFUQ TRAINING MANAGEMENT
        </span>

        <h2
          class="mt-5 max-w-md text-[39px] font-extrabold leading-nomral tracking-tight text-white xl:text-[46px]"
        >
          نظّم أعمالك،
          <span class="text-primary">وطوّر آفاق</span>
          التدريب.
        </h2>

        <p class="mt-5 max-w-sm text-[13px] leading-8 text-sidebar-foreground/70">
          منصة موحدة تساعدك على إدارة المتدربين والكورسات والحجوزات، ومتابعة أداء مركزك من مكان
          واحد.
        </p>

        <!-- Features -->
        <div class="mt-10 space-y-5">
          <div class="flex items-center gap-4">
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/6] text-primary"
            >
              <Users size={19} />
            </div>

            <div>
              <p class="text-[12px] font-bold text-white">إدارة المتدربين</p>
              <p class="mt-1 text-[11px] text-sidebar-foreground/60">
                ملفات وسجلات منظمة لكل متدرب
              </p>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/6 text-primary"
            >
              <BookOpen size={19} />
            </div>

            <div>
              <p class="text-[12px] font-bold text-white">متابعة الكورسات</p>
              <p class="mt-1 text-[11px] text-sidebar-foreground/60">
                تنظيم البرامج التدريبية والحجوزات
              </p>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/6 text-primary"
            >
              <ChartNoAxesCombined size={19} />
            </div>

            <div>
              <p class="text-[12px] font-bold text-white">تقارير واضحة</p>
              <p class="mt-1 text-[11px] text-sidebar-foreground/60">
                رؤية أفضل لأداء المركز ونتائجه
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="relative z-10 flex items-center justify-between border-t border-white/10 pt-6">
        <span class="text-[10px] font-medium text-sidebar-foreground/50"> أُفُق للتدريب </span>

        <span class="text-[10px] text-sidebar-foreground/50"> إدارة أكثر وضوحاً </span>
      </div>
    </aside>
  </div>
</main>
