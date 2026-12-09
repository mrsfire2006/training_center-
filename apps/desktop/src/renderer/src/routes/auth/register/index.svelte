<script lang="ts">
  import {
    ArrowLeft,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    UserRound,
    GraduationCap,
    ShieldCheck,
    BookOpen,
    Users,
    ChartNoAxesCombined,
    LoaderCircle,
    AlertCircle
  } from '@lucide/svelte'

  import { navigate, p } from '../../../../../../.router/router'

  let name = $state('')
  let email = $state('')
  let password = $state('')
  let confirmPassword = $state('')

  let showPassword = $state(false)
  let isSubmitting = $state(false)
  let errorMessage = $state('')

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()

    if (isSubmitting) return

    errorMessage = ''

    if (name.trim().length < 2) {
      errorMessage = 'يرجى إدخال الاسم بشكل صحيح.'
      return
    }

    if (password.length < 8) {
      errorMessage = 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.'
      return
    }

    if (password !== confirmPassword) {
      errorMessage = 'كلمتا المرور غير متطابقتين.'
      return
    }

    isSubmitting = true

    try {
      const { error } = await window.auth.signUp({
        name: name.trim(),
        email: email.trim(),
        password
      })

      if (error) {
        errorMessage = error.message || 'تعذر إنشاء الحساب. يرجى المحاولة مرة أخرى.'
        return
      }

      await navigate('/dashboard')
    } catch (error) {
      errorMessage =
        error instanceof Error ? error.message : 'حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.'
    } finally {
      isSubmitting = false
    }
  }
</script>

<svelte:head>
  <title>إنشاء حساب | أُفُق للتدريب</title>
  <meta name="description" content="إنشاء حساب جديد في نظام إدارة أُفُق للتدريب." />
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
    class="relative grid w-full max-w-6xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-black/4 lg:min-h-180 lg:grid-cols-[1.05fr_.95fr]"
  >
    <!-- Register section -->
    <section class="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-14 xl:px-20">
      <div class="w-full max-w-md">
        <!-- Mobile logo -->
        <a href={p('/')} class="mb-9 flex items-center gap-3 lg:hidden">
          <div
            class="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground"
          >
            <GraduationCap size={26} strokeWidth={1.8} />
          </div>

          <div>
            <div class="text-xl font-extrabold tracking-tight text-foreground">أُفُق</div>

            <div class="text-[11px] font-medium text-muted-foreground">للتدريب</div>
          </div>
        </a>

        <!-- Heading -->
        <div>
          <div
            class="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-[11px] font-bold text-primary"
          >
            <span class="size-1.5 rounded-full bg-primary"></span>
            انضم إلى أُفُق
          </div>

          <h1 class="text-3xl font-extrabold tracking-tight text-foreground sm:text-[38px]">
            إنشاء حساب جديد
          </h1>

          <p class="mt-3 text-sm leading-7 text-muted-foreground">
            أدخل بياناتك لإنشاء حسابك والبدء في استخدام منصة أُفُق للتدريب.
          </p>
        </div>

        <!-- Register form -->
        <form class="mt-8 space-y-4" onsubmit={handleSubmit}>
          <!-- Full name -->
          <div class="space-y-2">
            <label for="name" class="block text-[13px] font-bold text-foreground">
              الاسم بالكامل
            </label>

            <div class="group relative">
              <UserRound
                size={18}
                strokeWidth={1.7}
                class="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
              />

              <input
                id="name"
                bind:value={name}
                type="text"
                name="name"
                placeholder="أدخل اسمك بالكامل"
                autocomplete="name"
                minlength="2"
                maxlength="100"
                required
                disabled={isSubmitting}
                class="h-[50px] w-full rounded-xl border border-input bg-background pr-12 pl-4 text-[13px] text-foreground outline-none transition-all placeholder:text-muted-foreground/65 hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:opacity-60"
              />
            </div>
          </div>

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
                autocomplete="email"
                maxlength="254"
                required
                disabled={isSubmitting}
                class="h-[50px] w-full rounded-xl border border-input bg-background pr-12 pl-4 text-[13px] text-foreground outline-none transition-all placeholder:text-muted-foreground/65 hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:opacity-60"
              />
            </div>
          </div>

          <!-- Password -->
          <div class="space-y-2">
            <label for="password" class="block text-[13px] font-bold text-foreground">
              كلمة المرور
            </label>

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
                placeholder="أنشئ كلمة مرور قوية"
                autocomplete="new-password"
                minlength="8"
                maxlength="128"
                required
                disabled={isSubmitting}
                class="h-[50px] w-full rounded-xl border border-input bg-background pr-12 pl-12 text-[13px] text-foreground outline-none transition-all placeholder:text-muted-foreground/65 hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:opacity-60"
              />

              <button
                type="button"
                disabled={isSubmitting}
                onclick={() => (showPassword = !showPassword)}
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                class="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-primary disabled:opacity-50"
              >
                {#if showPassword}
                  <EyeOff size={18} strokeWidth={1.7} />
                {:else}
                  <Eye size={18} strokeWidth={1.7} />
                {/if}
              </button>
            </div>

            <p class="text-[10px] leading-5 text-muted-foreground">
              استخدم 8 أحرف على الأقل لحماية حسابك.
            </p>
          </div>

          <!-- Confirm password -->
          <div class="space-y-2">
            <label for="confirmPassword" class="block text-[13px] font-bold text-foreground">
              تأكيد كلمة المرور
            </label>

            <div class="group relative">
              <LockKeyhole
                size={18}
                strokeWidth={1.7}
                class="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
              />

              <input
                id="confirmPassword"
                bind:value={confirmPassword}
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                placeholder="أعد إدخال كلمة المرور"
                autocomplete="new-password"
                required
                disabled={isSubmitting}
                class="h-[50px] w-full rounded-xl border border-input bg-background pr-12 pl-4 text-[13px] text-foreground outline-none transition-all placeholder:text-muted-foreground/65 hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:opacity-60"
              />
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
            class="group flex h-[52px] w-full items-center justify-between rounded-xl bg-primary px-5 text-[13px] font-bold text-primary-foreground shadow-lg shadow-primary/15 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            <span>
              {isSubmitting ? 'جارٍ إنشاء الحساب...' : 'إنشاء الحساب'}
            </span>

            {#if isSubmitting}
              <LoaderCircle size={19} class="animate-spin" />
            {:else}
              <ArrowLeft size={19} class="transition-transform group-hover:-translate-x-1" />
            {/if}
          </button>
        </form>

        <!-- Login link -->
        <div class="mt-7 border-t border-border pt-6 text-center">
          <p class="text-[12px] text-muted-foreground">
            لديك حساب بالفعل؟

            <a
              href={p('/auth/login')}
              class="mr-1 font-bold text-primary underline-offset-4 transition-colors hover:underline"
            >
              تسجيل الدخول
            </a>
          </p>
        </div>

        <!-- Security -->
        <div class="mt-7 flex items-center justify-center gap-2 text-[10px] text-muted-foreground">
          <ShieldCheck size={15} />
          <span>بياناتك تُستخدم لإنشاء حسابك وإدارته</span>
        </div>
      </div>
    </section>

    <!-- Branding panel -->
    <aside
      class="relative hidden flex-col justify-between overflow-hidden bg-sidebar p-10 text-sidebar-foreground lg:flex xl:p-14"
    >
      <!-- Decorative circles -->
      <div
        class="pointer-events-none absolute -right-36 -top-36 size-[430px] rounded-full border border-white/[0.07]"
      ></div>

      <div
        class="pointer-events-none absolute -right-20 -top-20 size-[300px] rounded-full border border-white/[0.07]"
      ></div>

      <div
        class="pointer-events-none absolute -bottom-52 -left-32 size-[470px] rounded-full border border-white/[0.07]"
      ></div>

      <!-- Logo -->
      <a href={p('/')} class="relative z-10 flex w-fit items-center gap-3">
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
      </a>

      <!-- Main content -->
      <div class="relative z-10 my-12">
        <div
          class="mb-6 flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-primary"
        >
          <GraduationCap size={24} strokeWidth={1.7} />
        </div>

        <span class="text-[11px] font-bold tracking-[0.15em] text-primary"> WELCOME TO OFUQ </span>

        <h2
          class="mt-5 max-w-md text-[39px] font-extrabold leading-[1.5] tracking-tight text-white xl:text-[46px]"
        >
          كل بداية جديدة
          <span class="text-primary">تفتح آفاقاً</span>
          أوسع.
        </h2>

        <p class="mt-5 max-w-sm text-[13px] leading-8 text-sidebar-foreground/70">
          انضم إلى منصة أُفُق لإدارة التدريب، واجعل تنظيم المتدربين والكورسات ومتابعة الأداء أكثر
          سهولة ووضوحاً.
        </p>

        <!-- Features -->
        <div class="mt-10 space-y-5">
          <div class="flex items-center gap-4">
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-primary"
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
              class="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-primary"
            >
              <BookOpen size={19} />
            </div>

            <div>
              <p class="text-[12px] font-bold text-white">برامج تدريبية متنوعة</p>
              <p class="mt-1 text-[11px] text-sidebar-foreground/60">تنظيم الكورسات والحجوزات</p>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-primary"
            >
              <ChartNoAxesCombined size={19} />
            </div>

            <div>
              <p class="text-[12px] font-bold text-white">متابعة أداء المركز</p>
              <p class="mt-1 text-[11px] text-sidebar-foreground/60">
                تقارير وإحصائيات تساعدك على اتخاذ القرار
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="relative z-10 flex items-center justify-between border-t border-white/10 pt-6">
        <span class="text-[10px] font-medium text-sidebar-foreground/50"> أُفُق للتدريب </span>

        <span class="text-[10px] text-sidebar-foreground/50"> ابدأ رحلتك معنا </span>
      </div>
    </aside>
  </div>
</main>
