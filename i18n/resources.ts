import { appContentByLocale } from './appContent.ts';

function deepMerge<T extends Record<string, unknown>>(base: T, patch: Record<string, unknown>): T {
  const out = { ...base } as Record<string, unknown>;
  for (const [key, value] of Object.entries(patch)) {
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      out[key] = deepMerge((base[key] as Record<string, unknown>) || {}, value as Record<string, unknown>);
    } else {
      out[key] = value;
    }
  }
  return out as T;
}

/** Core UI strings — extend as more screens are migrated to i18n. */
const ptBR = {
  common: {
    loading: 'Carregando...',
    save: 'Salvar',
    cancel: 'Cancelar',
    back: 'Voltar',
    error: 'Erro',
    success: 'Sucesso',
    continue: 'Continuar',
    skip: 'Pular',
    or: 'Ou',
  },
  language: {
    title: 'Idioma',
    select: 'Selecione o idioma',
    autoDetected: 'Detectamos o idioma do seu dispositivo.',
  },
  auth: {
    welcome: 'Sua liberdade financeira começa aqui',
    login: 'Entrar',
    loggingIn: 'Entrando...',
    username: 'Usuário ou E-mail',
    password: 'Senha',
    rememberMe: 'Permanecer logado',
    forgotPassword: 'Esqueci minha senha',
    google: 'Google',
    noAccount: 'Não tem uma conta?',
    signUp: 'Cadastre-se',
    needHelp: 'Precisa de Ajuda?',
    loginFailed: 'Falha no login. Verifique suas credenciais.',
    googleFailed: 'Falha no login com Google.',
    continueWith: 'Ou continue com',
  },
  nav: {
    welcome: 'Bem vindo,',
    summary: 'Resumo',
    debits: 'Débitos',
    cards: 'Cartões',
    assets: 'Rendas',
    goals: 'Metas',
    ai: 'IA',
    plans: 'Planos Premium',
    categories: 'Categorias',
    account: 'Minha Conta',
    help: 'Ajuda',
    logout: 'Sair',
    coins: 'moedas',
  },
  account: {
    settings: 'Configurações de Conta',
    language: 'Idioma do app',
    changePassword: 'Alterar Senha',
    viewPlans: 'Ver Planos',
    managePlaySubscription: 'Gerenciar assinatura na Play Store',
    cancelSubscription: 'Cancelar Assinatura',
    reactivateSubscription: 'Reativar Assinatura',
    playSubscriptionHint: 'Assinaturas pelo Android são gerenciadas na Google Play Store.',
  },
  plans: {
    title: 'Planos FinSavior',
    subtitle: 'Escolha o plano ideal para sua jornada financeira.',
    current: 'PLANO ATUAL',
    upgrade: 'MUDAR PARA ESTE PLANO',
    free: 'PLANO BÁSICO',
    popular: 'Popular',
    trial: '7 Dias Grátis',
    perMonth: '/mês',
    perYear: '/ano',
    orYearly: 'ou {{price}}/ano (Economize!)',
    priceUnavailable: 'Preço indisponível',
    priceCacheNotice: 'Valores obtidos do cache sincronizado do provedor; o valor exato é confirmado no checkout.',
    subscribeOnAndroid: 'Assine pelo app Android (Google Play)',
    trialNote: '* O período de teste gratuito é concedido apenas para a primeira assinatura.',
    chooseCycle: 'Escolha o ciclo',
    chooseCycleDesc: 'Selecione como deseja ser cobrado pelo plano {{plan}}.',
    monthly: 'Mensal',
    monthlyDesc: 'Cobre mensalmente, cancele quando quiser.',
    annual: 'Anual',
    annualDesc: 'Pagamento único anual. Economia garantida.',
    bestValue: 'Melhor Valor',
    playBilling: 'Pagamento seguro via Google Play',
    stripeBilling: 'Pagamento via Stripe (web)',
    checkoutSuccess: 'Assinatura concluída! Seu plano ficará disponível em instantes.',
    checkoutError: 'Erro ao iniciar checkout. Tente novamente.',
    backToPlans: 'Voltar para planos',
  },
  onboarding: {
    step1Title: 'Controle Total',
    step1Desc: 'Gerencie seus débitos, cartões e ativos em um único lugar.',
    step2Title: 'Inteligência Artificial',
    step2Desc: 'Receba análises financeiras personalizadas com o poder da Savi AI.',
    step3Title: 'Segurança & Planos',
    step3Desc: 'Seus dados protegidos e planos que cabem no seu bolso.',
    next: 'Próximo',
    start: 'Começar',
  },
  errors: {
    GENERIC: 'Algo deu errado. Tente novamente.',
    PLAY_PRODUCT_UNKNOWN: 'Produto não reconhecido na Google Play.',
    PLAY_SUBSCRIPTION_INACTIVE: 'Esta assinatura não está ativa na Google Play.',
    PLAY_PURCHASE_LINKED_TO_OTHER_ACCOUNT: 'Esta compra já está vinculada a outra conta FinSavior.',
    PLAY_BILLING_NOT_CONFIGURED: 'Pagamentos pela Google Play indisponíveis no momento.',
    PLAY_BILLING_UNAVAILABLE: 'Google Play indisponível neste aparelho. Use um celular Android com Play Store instalada e atualizada (emuladores sem Play Store não funcionam).',
    PLAY_APP_BILLING_NOT_CONFIGURED: 'Esta versão do app não está publicada na Play Store com faturamento ativo. Instale pela Play Store (teste interno/fechado) e confira se a versão atual está publicada com as assinaturas ativas.',
    PLAY_BILLING_PERMISSION_DENIED: 'Servidor sem permissão na Google Play. Contate o suporte.',
    PLAY_PURCHASE_NOT_FOUND: 'Compra não encontrada na Google Play. Tente restaurar a assinatura.',
    PLAY_VERIFY_FAILED: 'Não foi possível validar a compra na Google Play. Tente novamente.',
    PLAY_MANAGED_IN_STORE: 'Assinaturas Google Play são gerenciadas na Play Store.',
    SUBSCRIPTION_OTHER_PROVIDER: 'Você já tem assinatura ativa por outro provedor. Cancele-a primeiro.',
    WHATSAPP_PAID_ONLY: 'A integração com WhatsApp está disponível apenas para planos pagos. Faça upgrade para utilizar.',
    WHATSAPP_SUBSCRIBERS_ONLY: 'Esta funcionalidade é para assinantes. Considere fazer upgrade para um plano pago.',
    WHATSAPP_DISABLE_ERROR: 'Erro ao desabilitar integração com WhatsApp.',
    WHATSAPP_MESSAGE_LIMIT: 'Você atingiu o limite de mensagens via WhatsApp do seu plano.',
    WHATSAPP_DISABLED: 'A funcionalidade do WhatsApp está desabilitada. Ative nas configurações do perfil.',
  },
};

const enUS = {
  common: {
    loading: 'Loading...',
    save: 'Save',
    cancel: 'Cancel',
    back: 'Back',
    error: 'Error',
    success: 'Success',
    continue: 'Continue',
    skip: 'Skip',
    or: 'Or',
  },
  language: {
    title: 'Language',
    select: 'Select language',
    autoDetected: 'We detected your device language.',
  },
  auth: {
    welcome: 'Your financial freedom starts here',
    login: 'Sign in',
    loggingIn: 'Signing in...',
    username: 'Username or email',
    password: 'Password',
    rememberMe: 'Stay signed in',
    forgotPassword: 'Forgot password',
    google: 'Google',
    noAccount: "Don't have an account?",
    signUp: 'Sign up',
    needHelp: 'Need help?',
    loginFailed: 'Login failed. Check your credentials.',
    googleFailed: 'Google sign-in failed.',
    continueWith: 'Or continue with',
  },
  nav: {
    welcome: 'Welcome,',
    summary: 'Summary',
    debits: 'Expenses',
    cards: 'Cards',
    assets: 'Income',
    goals: 'Goals',
    ai: 'AI',
    plans: 'Premium Plans',
    categories: 'Categories',
    account: 'My Account',
    help: 'Help',
    logout: 'Sign out',
    coins: 'coins',
  },
  account: {
    settings: 'Account Settings',
    language: 'App language',
    changePassword: 'Change Password',
    viewPlans: 'View Plans',
    managePlaySubscription: 'Manage subscription on Play Store',
    cancelSubscription: 'Cancel Subscription',
    reactivateSubscription: 'Reactivate Subscription',
    playSubscriptionHint: 'Android subscriptions are managed in the Google Play Store.',
  },
  plans: {
    title: 'FinSavior Plans',
    subtitle: 'Choose the best plan for your financial journey.',
    current: 'CURRENT PLAN',
    upgrade: 'SWITCH TO THIS PLAN',
    free: 'FREE PLAN',
    popular: 'Popular',
    trial: '7-Day Free Trial',
    perMonth: '/mo',
    perYear: '/yr',
    orYearly: 'or {{price}}/yr (Save!)',
    priceUnavailable: 'Price unavailable',
    priceCacheNotice: 'Prices loaded from synced provider cache; exact amount is confirmed at checkout.',
    subscribeOnAndroid: 'Subscribe via Android app (Google Play)',
    trialNote: '* Free trial applies only to your first subscription.',
    chooseCycle: 'Choose billing cycle',
    chooseCycleDesc: 'Select how you want to be billed for {{plan}}.',
    monthly: 'Monthly',
    monthlyDesc: 'Billed monthly, cancel anytime.',
    annual: 'Annual',
    annualDesc: 'One annual payment. Best savings.',
    bestValue: 'Best Value',
    playBilling: 'Secure payment via Google Play',
    stripeBilling: 'Payment via Stripe (web)',
    checkoutSuccess: 'Subscription complete! Your plan will be active shortly.',
    checkoutError: 'Could not start checkout. Please try again.',
    backToPlans: 'Back to plans',
  },
  onboarding: {
    step1Title: 'Full Control',
    step1Desc: 'Manage expenses, cards, and income in one place.',
    step2Title: 'Artificial Intelligence',
    step2Desc: 'Get personalized financial insights powered by Savi AI.',
    step3Title: 'Security & Plans',
    step3Desc: 'Your data protected with plans that fit your budget.',
    next: 'Next',
    start: 'Get started',
  },
  errors: {
    GENERIC: 'Something went wrong. Please try again.',
    PLAY_PRODUCT_UNKNOWN: 'Product not recognized on Google Play.',
    PLAY_SUBSCRIPTION_INACTIVE: 'This subscription is not active on Google Play.',
    PLAY_PURCHASE_LINKED_TO_OTHER_ACCOUNT: 'This purchase is already linked to another FinSavior account.',
    PLAY_BILLING_NOT_CONFIGURED: 'Google Play payments are unavailable right now.',
    PLAY_BILLING_UNAVAILABLE: 'Google Play is unavailable on this device. Use a real Android phone with an up-to-date Play Store (emulators without Play Store will not work).',
    PLAY_APP_BILLING_NOT_CONFIGURED: 'This app version is not published on the Play Store with billing enabled. Install from the Play Store (internal/closed test) and ensure the current version is published with active subscriptions.',
    PLAY_BILLING_PERMISSION_DENIED: 'Server lacks Google Play permissions. Contact support.',
    PLAY_PURCHASE_NOT_FOUND: 'Purchase not found on Google Play. Try restoring your subscription.',
    PLAY_VERIFY_FAILED: 'Could not validate the purchase on Google Play. Please try again.',
    PLAY_MANAGED_IN_STORE: 'Google Play subscriptions are managed in the Play Store.',
    SUBSCRIPTION_OTHER_PROVIDER: 'You already have an active subscription with another provider. Cancel it first.',
    WHATSAPP_PAID_ONLY: 'WhatsApp integration is available on paid plans only. Upgrade to use it.',
    WHATSAPP_SUBSCRIBERS_ONLY: 'This feature is for subscribers. Consider upgrading to a paid plan.',
    WHATSAPP_DISABLE_ERROR: 'Failed to disable WhatsApp integration.',
    WHATSAPP_MESSAGE_LIMIT: 'You reached your plan WhatsApp message limit.',
    WHATSAPP_DISABLED: 'WhatsApp is disabled. Enable it in your profile settings.',
  },
};

const es = {
  common: { loading: 'Cargando...', save: 'Guardar', cancel: 'Cancelar', back: 'Volver', error: 'Error', success: 'Éxito', continue: 'Continuar', skip: 'Omitir', or: 'O' },
  language: { title: 'Idioma', select: 'Seleccione el idioma', autoDetected: 'Detectamos el idioma de su dispositivo.' },
  auth: { welcome: 'Tu libertad financiera empieza aquí', login: 'Entrar', loggingIn: 'Entrando...', username: 'Usuario o correo', password: 'Contraseña', rememberMe: 'Permanecer conectado', forgotPassword: 'Olvidé mi contraseña', google: 'Google', noAccount: '¿No tienes cuenta?', signUp: 'Regístrate', needHelp: '¿Necesitas ayuda?', loginFailed: 'Error al iniciar sesión.', googleFailed: 'Error con Google.', continueWith: 'O continúa con' },
  nav: { welcome: 'Bienvenido,', summary: 'Resumen', debits: 'Gastos', cards: 'Tarjetas', assets: 'Ingresos', goals: 'Metas', ai: 'IA', plans: 'Planes Premium', categories: 'Categorías', account: 'Mi Cuenta', help: 'Ayuda', logout: 'Salir', coins: 'monedas' },
  account: { settings: 'Configuración', language: 'Idioma de la app', changePassword: 'Cambiar contraseña', viewPlans: 'Ver planes', managePlaySubscription: 'Gestionar en Play Store', cancelSubscription: 'Cancelar suscripción', reactivateSubscription: 'Reactivar suscripción', playSubscriptionHint: 'Las suscripciones de Android se gestionan en Google Play.' },
  plans: { title: 'Planes FinSavior', subtitle: 'Elige el plan ideal para tu camino financiero.', current: 'PLAN ACTUAL', upgrade: 'CAMBIAR A ESTE PLAN', free: 'PLAN GRATIS', popular: 'Popular', trial: '7 días gratis', perMonth: '/mes', perYear: '/año', orYearly: 'o {{price}}/año (¡Ahorra!)', trialNote: '* La prueba gratis aplica solo a la primera suscripción.', chooseCycle: 'Elige el ciclo', chooseCycleDesc: 'Selecciona cómo quieres pagar {{plan}}.', monthly: 'Mensual', monthlyDesc: 'Cobro mensual, cancela cuando quieras.', annual: 'Anual', annualDesc: 'Pago anual único.', bestValue: 'Mejor valor', playBilling: 'Pago seguro con Google Play', stripeBilling: 'Pago con Stripe (web)', checkoutSuccess: '¡Suscripción completada!', checkoutError: 'Error al iniciar el pago.', backToPlans: 'Volver a planes' },
  onboarding: { step1Title: 'Control total', step1Desc: 'Gestiona gastos, tarjetas e ingresos en un solo lugar.', step2Title: 'Inteligencia artificial', step2Desc: 'Análisis financieros personalizados con Savi AI.', step3Title: 'Seguridad y planes', step3Desc: 'Tus datos protegidos con planes accesibles.', next: 'Siguiente', start: 'Empezar' },
  errors: { GENERIC: 'Algo salió mal. Inténtalo de nuevo.', PLAY_PRODUCT_UNKNOWN: 'Producto no reconocido en Google Play.', PLAY_SUBSCRIPTION_INACTIVE: 'Esta suscripción no está activa en Google Play.', PLAY_PURCHASE_LINKED_TO_OTHER_ACCOUNT: 'Esta compra ya está vinculada a otra cuenta FinSavior.', PLAY_BILLING_NOT_CONFIGURED: 'Pagos por Google Play no disponibles por ahora.', PLAY_VERIFY_FAILED: 'No se pudo validar la compra en Google Play. Inténtalo de nuevo.', PLAY_MANAGED_IN_STORE: 'Las suscripciones de Google Play se gestionan en la Play Store.', SUBSCRIPTION_OTHER_PROVIDER: 'Ya tienes una suscripción activa con otro proveedor. Cancélala primero.', WHATSAPP_PAID_ONLY: 'La integración de WhatsApp solo está disponible en planes de pago. Haz upgrade para usarla.', WHATSAPP_SUBSCRIBERS_ONLY: 'Esta función es para suscriptores. Considera un plan de pago.', WHATSAPP_DISABLE_ERROR: 'Error al desactivar la integración de WhatsApp.', WHATSAPP_MESSAGE_LIMIT: 'Alcanzaste el límite de mensajes de WhatsApp de tu plan.', WHATSAPP_DISABLED: 'WhatsApp está desactivado. Actívalo en la configuración del perfil.' },
};

const fr = {
  common: { loading: 'Chargement...', save: 'Enregistrer', cancel: 'Annuler', back: 'Retour', error: 'Erreur', success: 'Succès', continue: 'Continuer', skip: 'Passer', or: 'Ou' },
  language: { title: 'Langue', select: 'Choisir la langue', autoDetected: 'Nous avons détecté la langue de votre appareil.' },
  auth: { welcome: 'Votre liberté financière commence ici', login: 'Connexion', loggingIn: 'Connexion...', username: 'Utilisateur ou e-mail', password: 'Mot de passe', rememberMe: 'Rester connecté', forgotPassword: 'Mot de passe oublié', google: 'Google', noAccount: 'Pas de compte ?', signUp: "S'inscrire", needHelp: 'Besoin d\'aide ?', loginFailed: 'Échec de connexion.', googleFailed: 'Échec Google.', continueWith: 'Ou continuez avec' },
  nav: { welcome: 'Bienvenue,', summary: 'Résumé', debits: 'Dépenses', cards: 'Cartes', assets: 'Revenus', goals: 'Objectifs', ai: 'IA', plans: 'Plans Premium', categories: 'Catégories', account: 'Mon compte', help: 'Aide', logout: 'Déconnexion', coins: 'pièces' },
  account: { settings: 'Paramètres du compte', language: "Langue de l'app", changePassword: 'Changer le mot de passe', viewPlans: 'Voir les plans', managePlaySubscription: 'Gérer sur Play Store', cancelSubscription: "Annuler l'abonnement", reactivateSubscription: "Réactiver l'abonnement", playSubscriptionHint: 'Les abonnements Android sont gérés sur Google Play.' },
  plans: { title: 'Plans FinSavior', subtitle: 'Choisissez le plan idéal pour votre parcours financier.', current: 'PLAN ACTUEL', upgrade: 'PASSER À CE PLAN', free: 'PLAN GRATUIT', popular: 'Populaire', trial: '7 jours gratuits', perMonth: '/mois', perYear: '/an', orYearly: 'ou {{price}}/an (Économisez !)', trialNote: "* L'essai gratuit s'applique à la première souscription.", chooseCycle: 'Choisir le cycle', chooseCycleDesc: 'Sélectionnez la facturation pour {{plan}}.', monthly: 'Mensuel', monthlyDesc: 'Facturation mensuelle.', annual: 'Annuel', annualDesc: 'Paiement annuel unique.', bestValue: 'Meilleure offre', playBilling: 'Paiement sécurisé via Google Play', stripeBilling: 'Paiement via Stripe (web)', checkoutSuccess: 'Abonnement terminé !', checkoutError: 'Impossible de démarrer le paiement.', backToPlans: 'Retour aux plans' },
  onboarding: { step1Title: 'Contrôle total', step1Desc: 'Gérez dépenses, cartes et revenus au même endroit.', step2Title: 'Intelligence artificielle', step2Desc: 'Analyses financières personnalisées avec Savi AI.', step3Title: 'Sécurité et plans', step3Desc: 'Vos données protégées avec des plans abordables.', next: 'Suivant', start: 'Commencer' },
  errors: { GENERIC: 'Une erreur est survenue. Réessayez.', PLAY_PRODUCT_UNKNOWN: 'Produit non reconnu sur Google Play.', PLAY_SUBSCRIPTION_INACTIVE: "Cet abonnement n'est pas actif sur Google Play.", PLAY_PURCHASE_LINKED_TO_OTHER_ACCOUNT: 'Cet achat est déjà lié à un autre compte FinSavior.', PLAY_BILLING_NOT_CONFIGURED: 'Paiements Google Play indisponibles pour le moment.', PLAY_VERIFY_FAILED: "Impossible de valider l'achat sur Google Play. Réessayez.", PLAY_MANAGED_IN_STORE: 'Les abonnements Google Play se gèrent dans le Play Store.', SUBSCRIPTION_OTHER_PROVIDER: 'Vous avez déjà un abonnement actif chez un autre fournisseur. Annulez-le d\'abord.', WHATSAPP_PAID_ONLY: "L'intégration WhatsApp n'est disponible que sur les plans payants. Passez à un plan supérieur.", WHATSAPP_SUBSCRIBERS_ONLY: 'Cette fonctionnalité est réservée aux abonnés. Envisagez un plan payant.', WHATSAPP_DISABLE_ERROR: "Erreur lors de la désactivation de l'intégration WhatsApp.", WHATSAPP_MESSAGE_LIMIT: 'Vous avez atteint la limite de messages WhatsApp de votre plan.', WHATSAPP_DISABLED: 'WhatsApp est désactivé. Activez-le dans les paramètres du profil.' },
};

const zhCN = {
  common: { loading: '加载中...', save: '保存', cancel: '取消', back: '返回', error: '错误', success: '成功', continue: '继续', skip: '跳过', or: '或' },
  language: { title: '语言', select: '选择语言', autoDetected: '我们已检测您的设备语言。' },
  auth: { welcome: '您的财务自由从这里开始', login: '登录', loggingIn: '登录中...', username: '用户名或邮箱', password: '密码', rememberMe: '保持登录', forgotPassword: '忘记密码', google: 'Google', noAccount: '没有账户？', signUp: '注册', needHelp: '需要帮助？', loginFailed: '登录失败。', googleFailed: 'Google 登录失败。', continueWith: '或继续使用' },
  nav: { welcome: '欢迎，', summary: '概览', debits: '支出', cards: '信用卡', assets: '收入', goals: '目标', ai: 'AI', plans: '高级计划', categories: '分类', account: '我的账户', help: '帮助', logout: '退出', coins: '金币' },
  account: { settings: '账户设置', language: '应用语言', changePassword: '修改密码', viewPlans: '查看计划', managePlaySubscription: '在 Play 商店管理订阅', cancelSubscription: '取消订阅', reactivateSubscription: '重新激活订阅', playSubscriptionHint: 'Android 订阅请在 Google Play 商店管理。' },
  plans: { title: 'FinSavior 计划', subtitle: '选择最适合您的财务计划。', current: '当前计划', upgrade: '切换到此计划', free: '免费计划', popular: '热门', trial: '7天免费试用', perMonth: '/月', perYear: '/年', orYearly: '或 {{price}}/年（省钱！）', trialNote: '* 免费试用仅适用于首次订阅。', chooseCycle: '选择周期', chooseCycleDesc: '选择 {{plan}} 的计费方式。', monthly: '月付', monthlyDesc: '按月计费，随时取消。', annual: '年付', annualDesc: '一次性年付。', bestValue: '最划算', playBilling: '通过 Google Play 安全支付', stripeBilling: '通过 Stripe 支付（网页）', checkoutSuccess: '订阅完成！', checkoutError: '无法开始结账。', backToPlans: '返回计划' },
  onboarding: { step1Title: '全面掌控', step1Desc: '在一个地方管理支出、卡片和收入。', step2Title: '人工智能', step2Desc: 'Savi AI 提供个性化财务分析。', step3Title: '安全与计划', step3Desc: '数据安全，计划实惠。', next: '下一步', start: '开始' },
  errors: { GENERIC: '出了点问题，请重试。', PLAY_PRODUCT_UNKNOWN: 'Google Play 无法识别该产品。', PLAY_SUBSCRIPTION_INACTIVE: '该订阅在 Google Play 上未激活。', PLAY_PURCHASE_LINKED_TO_OTHER_ACCOUNT: '该购买已绑定到另一个 FinSavior 账户。', PLAY_BILLING_NOT_CONFIGURED: 'Google Play 支付暂不可用。', PLAY_VERIFY_FAILED: '无法在 Google Play 验证购买，请重试。', PLAY_MANAGED_IN_STORE: 'Google Play 订阅请在 Play 商店管理。', SUBSCRIPTION_OTHER_PROVIDER: '您已有其他渠道的有效订阅，请先取消。', WHATSAPP_PAID_ONLY: 'WhatsApp 集成仅适用于付费套餐，请升级后使用。', WHATSAPP_SUBSCRIBERS_ONLY: '此功能面向订阅用户，请考虑升级到付费套餐。', WHATSAPP_DISABLE_ERROR: '禁用 WhatsApp 集成时出错。', WHATSAPP_MESSAGE_LIMIT: '您已达到当前套餐的 WhatsApp 消息上限。', WHATSAPP_DISABLED: 'WhatsApp 已禁用，请在个人资料设置中启用。' },
};

const ja = {
  common: { loading: '読み込み中...', save: '保存', cancel: 'キャンセル', back: '戻る', error: 'エラー', success: '成功', continue: '続ける', skip: 'スキップ', or: 'または' },
  language: { title: '言語', select: '言語を選択', autoDetected: 'デバイスの言語を検出しました。' },
  auth: { welcome: '金融の自由はここから', login: 'ログイン', loggingIn: 'ログイン中...', username: 'ユーザー名またはメール', password: 'パスワード', rememberMe: 'ログイン状態を保持', forgotPassword: 'パスワードを忘れた', google: 'Google', noAccount: 'アカウントをお持ちでない？', signUp: '登録', needHelp: 'ヘルプ', loginFailed: 'ログインに失敗しました。', googleFailed: 'Googleログインに失敗しました。', continueWith: 'または続ける' },
  nav: { welcome: 'ようこそ、', summary: '概要', debits: '支出', cards: 'カード', assets: '収入', goals: '目標', ai: 'AI', plans: 'プレミアム', categories: 'カテゴリ', account: 'アカウント', help: 'ヘルプ', logout: 'ログアウト', coins: 'コイン' },
  account: { settings: 'アカウント設定', language: 'アプリの言語', changePassword: 'パスワード変更', viewPlans: 'プランを見る', managePlaySubscription: 'Play ストアで管理', cancelSubscription: 'サブスク解除', reactivateSubscription: 'サブスク再開', playSubscriptionHint: 'AndroidのサブスクはGoogle Playで管理します。' },
  plans: { title: 'FinSaviorプラン', subtitle: '最適なプランをお選びください。', current: '現在のプラン', upgrade: 'このプランに変更', free: '無料プラン', popular: '人気', trial: '7日間無料', perMonth: '/月', perYear: '/年', orYearly: 'または {{price}}/年（お得！）', trialNote: '* 無料トライアルは初回のみ。', chooseCycle: '請求サイクル', chooseCycleDesc: '{{plan}} の請求方法を選択。', monthly: '月額', monthlyDesc: '月額請求、いつでも解約。', annual: '年額', annualDesc: '年一括払い。', bestValue: 'お得', playBilling: 'Google Playで安全に決済', stripeBilling: 'Stripe決済（Web）', checkoutSuccess: '登録完了！', checkoutError: '決済を開始できませんでした。', backToPlans: 'プランに戻る' },
  onboarding: { step1Title: '完全コントロール', step1Desc: '支出・カード・収入を一元管理。', step2Title: 'AI', step2Desc: 'Savi AIによるパーソナル分析。', step3Title: 'セキュリティとプラン', step3Desc: 'データ保護と手頃なプラン。', next: '次へ', start: '始める' },
  errors: { GENERIC: 'エラーが発生しました。もう一度お試しください。', PLAY_PRODUCT_UNKNOWN: 'Google Playで認識されない商品です。', PLAY_SUBSCRIPTION_INACTIVE: 'このサブスクはGoogle Playで有効ではありません。', PLAY_PURCHASE_LINKED_TO_OTHER_ACCOUNT: 'この購入は別のFinSaviorアカウントに紐づいています。', PLAY_BILLING_NOT_CONFIGURED: 'Google Play決済は現在利用できません。', PLAY_VERIFY_FAILED: 'Google Playで購入を確認できませんでした。再試行してください。', PLAY_MANAGED_IN_STORE: 'Google PlayのサブスクはPlayストアで管理します。', SUBSCRIPTION_OTHER_PROVIDER: '別のプロバイダーで有効なサブスクがあります。先に解約してください。', WHATSAPP_PAID_ONLY: 'WhatsApp連携は有料プランのみ利用できます。アップグレードしてください。', WHATSAPP_SUBSCRIBERS_ONLY: 'この機能はサブスクユーザー向けです。有料プランをご検討ください。', WHATSAPP_DISABLE_ERROR: 'WhatsApp連携の無効化に失敗しました。', WHATSAPP_MESSAGE_LIMIT: 'プランのWhatsAppメッセージ上限に達しました。', WHATSAPP_DISABLED: 'WhatsAppは無効です。プロフィール設定で有効にしてください。' },
};

const de = {
  common: { loading: 'Laden...', save: 'Speichern', cancel: 'Abbrechen', back: 'Zurück', error: 'Fehler', success: 'Erfolg', continue: 'Weiter', skip: 'Überspringen', or: 'Oder' },
  language: { title: 'Sprache', select: 'Sprache wählen', autoDetected: 'Wir haben Ihre Gerätesprache erkannt.' },
  auth: { welcome: 'Ihre finanzielle Freiheit beginnt hier', login: 'Anmelden', loggingIn: 'Anmeldung...', username: 'Benutzer oder E-Mail', password: 'Passwort', rememberMe: 'Angemeldet bleiben', forgotPassword: 'Passwort vergessen', google: 'Google', noAccount: 'Kein Konto?', signUp: 'Registrieren', needHelp: 'Hilfe?', loginFailed: 'Anmeldung fehlgeschlagen.', googleFailed: 'Google-Anmeldung fehlgeschlagen.', continueWith: 'Oder fortfahren mit' },
  nav: { welcome: 'Willkommen,', summary: 'Übersicht', debits: 'Ausgaben', cards: 'Karten', assets: 'Einkommen', goals: 'Ziele', ai: 'KI', plans: 'Premium', categories: 'Kategorien', account: 'Mein Konto', help: 'Hilfe', logout: 'Abmelden', coins: 'Münzen' },
  account: { settings: 'Kontoeinstellungen', language: 'App-Sprache', changePassword: 'Passwort ändern', viewPlans: 'Pläne ansehen', managePlaySubscription: 'Im Play Store verwalten', cancelSubscription: 'Abo kündigen', reactivateSubscription: 'Abo reaktivieren', playSubscriptionHint: 'Android-Abos werden im Google Play Store verwaltet.' },
  plans: { title: 'FinSavior Pläne', subtitle: 'Wählen Sie den passenden Plan.', current: 'AKTUELLER PLAN', upgrade: 'ZU DIESEM PLAN WECHSELN', free: 'KOSTENLOS', popular: 'Beliebt', trial: '7 Tage gratis', perMonth: '/Monat', perYear: '/Jahr', orYearly: 'oder {{price}}/Jahr (Sparen!)', trialNote: '* Gratis-Test nur bei erstem Abo.', chooseCycle: 'Abrechnungszyklus', chooseCycleDesc: 'Abrechnung für {{plan}} wählen.', monthly: 'Monatlich', monthlyDesc: 'Monatliche Abrechnung.', annual: 'Jährlich', annualDesc: 'Einmalige Jahreszahlung.', bestValue: 'Bester Wert', playBilling: 'Sichere Zahlung via Google Play', stripeBilling: 'Zahlung via Stripe (Web)', checkoutSuccess: 'Abo abgeschlossen!', checkoutError: 'Checkout konnte nicht gestartet werden.', backToPlans: 'Zurück zu Plänen' },
  onboarding: { step1Title: 'Volle Kontrolle', step1Desc: 'Ausgaben, Karten und Einkommen an einem Ort.', step2Title: 'Künstliche Intelligenz', step2Desc: 'Personalisierte Analysen mit Savi AI.', step3Title: 'Sicherheit & Pläne', step3Desc: 'Geschützte Daten, faire Preise.', next: 'Weiter', start: 'Loslegen' },
  errors: { GENERIC: 'Etwas ist schiefgelaufen. Bitte erneut versuchen.', PLAY_PRODUCT_UNKNOWN: 'Produkt bei Google Play nicht erkannt.', PLAY_SUBSCRIPTION_INACTIVE: 'Dieses Abo ist bei Google Play nicht aktiv.', PLAY_PURCHASE_LINKED_TO_OTHER_ACCOUNT: 'Dieser Kauf ist bereits mit einem anderen FinSavior-Konto verknüpft.', PLAY_BILLING_NOT_CONFIGURED: 'Google-Play-Zahlungen derzeit nicht verfügbar.', PLAY_VERIFY_FAILED: 'Kauf konnte bei Google Play nicht bestätigt werden. Bitte erneut versuchen.', PLAY_MANAGED_IN_STORE: 'Google-Play-Abos werden im Play Store verwaltet.', SUBSCRIPTION_OTHER_PROVIDER: 'Sie haben bereits ein aktives Abo bei einem anderen Anbieter. Kündigen Sie es zuerst.', WHATSAPP_PAID_ONLY: 'WhatsApp-Integration ist nur in kostenpflichtigen Plänen verfügbar. Bitte upgraden.', WHATSAPP_SUBSCRIBERS_ONLY: 'Diese Funktion ist für Abonnenten. Erwägen Sie ein Upgrade.', WHATSAPP_DISABLE_ERROR: 'WhatsApp-Integration konnte nicht deaktiviert werden.', WHATSAPP_MESSAGE_LIMIT: 'Sie haben das WhatsApp-Nachrichtenlimit Ihres Plans erreicht.', WHATSAPP_DISABLED: 'WhatsApp ist deaktiviert. Aktivieren Sie es in den Profileinstellungen.' },
};

const it = {
  common: { loading: 'Caricamento...', save: 'Salva', cancel: 'Annulla', back: 'Indietro', error: 'Errore', success: 'Successo', continue: 'Continua', skip: 'Salta', or: 'Oppure' },
  language: { title: 'Lingua', select: 'Seleziona lingua', autoDetected: 'Abbiamo rilevato la lingua del dispositivo.' },
  auth: { welcome: 'La tua libertà finanziaria inizia qui', login: 'Accedi', loggingIn: 'Accesso...', username: 'Utente o email', password: 'Password', rememberMe: 'Resta connesso', forgotPassword: 'Password dimenticata', google: 'Google', noAccount: 'Non hai un account?', signUp: 'Registrati', needHelp: 'Serve aiuto?', loginFailed: 'Accesso fallito.', googleFailed: 'Accesso Google fallito.', continueWith: 'Oppure continua con' },
  nav: { welcome: 'Benvenuto,', summary: 'Riepilogo', debits: 'Spese', cards: 'Carte', assets: 'Entrate', goals: 'Obiettivi', ai: 'IA', plans: 'Piani Premium', categories: 'Categorie', account: 'Il mio account', help: 'Aiuto', logout: 'Esci', coins: 'monete' },
  account: { settings: 'Impostazioni account', language: "Lingua dell'app", changePassword: 'Cambia password', viewPlans: 'Vedi piani', managePlaySubscription: 'Gestisci su Play Store', cancelSubscription: 'Annulla abbonamento', reactivateSubscription: 'Riattiva abbonamento', playSubscriptionHint: 'Gli abbonamenti Android si gestiscono su Google Play.' },
  plans: { title: 'Piani FinSavior', subtitle: 'Scegli il piano ideale per te.', current: 'PIANO ATTUALE', upgrade: 'PASSA A QUESTO PIANO', free: 'PIANO GRATUITO', popular: 'Popolare', trial: '7 giorni gratis', perMonth: '/mese', perYear: '/anno', orYearly: 'o {{price}}/anno (Risparmia!)', trialNote: '* Prova gratuita solo al primo abbonamento.', chooseCycle: 'Scegli il ciclo', chooseCycleDesc: 'Seleziona la fatturazione per {{plan}}.', monthly: 'Mensile', monthlyDesc: 'Fatturazione mensile.', annual: 'Annuale', annualDesc: 'Pagamento annuale unico.', bestValue: 'Miglior valore', playBilling: 'Pagamento sicuro via Google Play', stripeBilling: 'Pagamento via Stripe (web)', checkoutSuccess: 'Abbonamento completato!', checkoutError: 'Impossibile avviare il checkout.', backToPlans: 'Torna ai piani' },
  onboarding: { step1Title: 'Controllo totale', step1Desc: 'Gestisci spese, carte e entrate in un unico posto.', step2Title: 'Intelligenza artificiale', step2Desc: 'Analisi personalizzate con Savi AI.', step3Title: 'Sicurezza e piani', step3Desc: 'Dati protetti e piani accessibili.', next: 'Avanti', start: 'Inizia' },
  errors: { GENERIC: 'Qualcosa è andato storto. Riprova.', PLAY_PRODUCT_UNKNOWN: 'Prodotto non riconosciuto su Google Play.', PLAY_SUBSCRIPTION_INACTIVE: 'Questo abbonamento non è attivo su Google Play.', PLAY_PURCHASE_LINKED_TO_OTHER_ACCOUNT: 'Questo acquisto è già collegato a un altro account FinSavior.', PLAY_BILLING_NOT_CONFIGURED: 'Pagamenti Google Play al momento non disponibili.', PLAY_VERIFY_FAILED: "Impossibile convalidare l'acquisto su Google Play. Riprova.", PLAY_MANAGED_IN_STORE: 'Gli abbonamenti Google Play si gestiscono nel Play Store.', SUBSCRIPTION_OTHER_PROVIDER: 'Hai già un abbonamento attivo con un altro provider. Annullalo prima.', WHATSAPP_PAID_ONLY: "L'integrazione WhatsApp è disponibile solo sui piani a pagamento. Esegui l'upgrade.", WHATSAPP_SUBSCRIBERS_ONLY: 'Questa funzione è per gli abbonati. Considera un piano a pagamento.', WHATSAPP_DISABLE_ERROR: "Errore durante la disattivazione dell'integrazione WhatsApp.", WHATSAPP_MESSAGE_LIMIT: 'Hai raggiunto il limite di messaggi WhatsApp del tuo piano.', WHATSAPP_DISABLED: 'WhatsApp è disattivato. Abilitalo nelle impostazioni del profilo.' },
};

const ko = {
  common: { loading: '로딩 중...', save: '저장', cancel: '취소', back: '뒤로', error: '오류', success: '성공', continue: '계속', skip: '건너뛰기', or: '또는' },
  language: { title: '언어', select: '언어 선택', autoDetected: '기기 언어를 감지했습니다.' },
  auth: { welcome: '재정적 자유가 여기서 시작됩니다', login: '로그인', loggingIn: '로그인 중...', username: '사용자명 또는 이메일', password: '비밀번호', rememberMe: '로그인 유지', forgotPassword: '비밀번호 찾기', google: 'Google', noAccount: '계정이 없으신가요?', signUp: '가입', needHelp: '도움이 필요하신가요?', loginFailed: '로그인 실패.', googleFailed: 'Google 로그인 실패.', continueWith: '또는 계속하기' },
  nav: { welcome: '환영합니다,', summary: '요약', debits: '지출', cards: '카드', assets: '수입', goals: '목표', ai: 'AI', plans: '프리미엄', categories: '카테고리', account: '내 계정', help: '도움말', logout: '로그아웃', coins: '코인' },
  account: { settings: '계정 설정', language: '앱 언어', changePassword: '비밀번호 변경', viewPlans: '플랜 보기', managePlaySubscription: 'Play 스토어에서 관리', cancelSubscription: '구독 취소', reactivateSubscription: '구독 재활성화', playSubscriptionHint: 'Android 구독은 Google Play에서 관리합니다.' },
  plans: { title: 'FinSavior 플랜', subtitle: '재정 여정에 맞는 플랜을 선택하세요.', current: '현재 플랜', upgrade: '이 플랜으로 변경', free: '무료 플랜', popular: '인기', trial: '7일 무료', perMonth: '/월', perYear: '/년', orYearly: '또는 {{price}}/년 (절약!)', trialNote: '* 무료 체험은 첫 구독에만 적용됩니다.', chooseCycle: '결제 주기', chooseCycleDesc: '{{plan}} 결제 방식을 선택하세요.', monthly: '월간', monthlyDesc: '월별 결제, 언제든 취소.', annual: '연간', annualDesc: '연 1회 결제.', bestValue: '최고 가치', playBilling: 'Google Play 안전 결제', stripeBilling: 'Stripe 결제 (웹)', checkoutSuccess: '구독 완료!', checkoutError: '결제를 시작할 수 없습니다.', backToPlans: '플랜으로 돌아가기' },
  onboarding: { step1Title: '완벽한 통제', step1Desc: '지출, 카드, 수입을 한곳에서 관리.', step2Title: '인공지능', step2Desc: 'Savi AI 맞춤 재정 분석.', step3Title: '보안과 플랜', step3Desc: '데이터 보호와 합리적인 가격.', next: '다음', start: '시작' },
  errors: { GENERIC: '문제가 발생했습니다. 다시 시도해 주세요.', PLAY_PRODUCT_UNKNOWN: 'Google Play에서 인식할 수 없는 상품입니다.', PLAY_SUBSCRIPTION_INACTIVE: '이 구독은 Google Play에서 활성 상태가 아닙니다.', PLAY_PURCHASE_LINKED_TO_OTHER_ACCOUNT: '이 구매는 이미 다른 FinSavior 계정에 연결되어 있습니다.', PLAY_BILLING_NOT_CONFIGURED: 'Google Play 결제를 지금은 사용할 수 없습니다.', PLAY_VERIFY_FAILED: 'Google Play에서 구매를 확인할 수 없습니다. 다시 시도해 주세요.', PLAY_MANAGED_IN_STORE: 'Google Play 구독은 Play 스토어에서 관리합니다.', SUBSCRIPTION_OTHER_PROVIDER: '다른 제공업체의 활성 구독이 있습니다. 먼저 취소해 주세요.', WHATSAPP_PAID_ONLY: 'WhatsApp 연동은 유료 플랜에서만 이용할 수 있습니다. 업그레이드해 주세요.', WHATSAPP_SUBSCRIBERS_ONLY: '이 기능은 구독자용입니다. 유료 플랜을 고려해 주세요.', WHATSAPP_DISABLE_ERROR: 'WhatsApp 연동을 비활성화하지 못했습니다.', WHATSAPP_MESSAGE_LIMIT: '플랜의 WhatsApp 메시지 한도에 도달했습니다.', WHATSAPP_DISABLED: 'WhatsApp이 비활성화되어 있습니다. 프로필 설정에서 활성화하세요.' },
};

const hi = {
  common: { loading: 'लोड हो रहा है...', save: 'सहेजें', cancel: 'रद्द करें', back: 'वापस', error: 'त्रुटि', success: 'सफल', continue: 'जारी रखें', skip: 'छोड़ें', or: 'या' },
  language: { title: 'भाषा', select: 'भाषा चुनें', autoDetected: 'हमने आपके डिवाइस की भाषा पहचानी।' },
  auth: { welcome: 'आपकी वित्तीय स्वतंत्रता यहाँ से शुरू', login: 'लॉग इन', loggingIn: 'लॉग इन हो रहा है...', username: 'उपयोगकर्ता या ईमेल', password: 'पासवर्ड', rememberMe: 'लॉग इन रखें', forgotPassword: 'पासवर्ड भूल गए', google: 'Google', noAccount: 'खाता नहीं है?', signUp: 'साइन अप', needHelp: 'मदद चाहिए?', loginFailed: 'लॉग इन विफल।', googleFailed: 'Google लॉग इन विफल।', continueWith: 'या जारी रखें' },
  nav: { welcome: 'स्वागत है,', summary: 'सारांश', debits: 'खर्च', cards: 'कार्ड', assets: 'आय', goals: 'लक्ष्य', ai: 'AI', plans: 'प्रीमियम', categories: 'श्रेणियाँ', account: 'मेरा खाता', help: 'सहायता', logout: 'लॉग आउट', coins: 'सिक्के' },
  account: { settings: 'खाता सेटिंग्स', language: 'ऐप भाषा', changePassword: 'पासवर्ड बदलें', viewPlans: 'प्लान देखें', managePlaySubscription: 'Play Store में प्रबंधित करें', cancelSubscription: 'सदस्यता रद्द', reactivateSubscription: 'सदस्यता पुनः सक्रिय', playSubscriptionHint: 'Android सदस्यता Google Play में प्रबंधित होती है।' },
  plans: { title: 'FinSavior प्लान', subtitle: 'अपनी वित्तीय यात्रा के लिए सही प्लान चुनें।', current: 'वर्तमान प्लान', upgrade: 'इस प्लान पर स्विच करें', free: 'मुफ़्त प्लान', popular: 'लोकप्रिय', trial: '7 दिन मुफ़्त', perMonth: '/माह', perYear: '/वर्ष', orYearly: 'या {{price}}/वर्ष (बचत!)', trialNote: '* मुफ़्त ट्रायल केवल पहली सदस्यता पर।', chooseCycle: 'बिलिंग चक्र', chooseCycleDesc: '{{plan}} के लिए बिलिंग चुनें।', monthly: 'मासिक', monthlyDesc: 'मासिक बिलिंग, कभी भी रद्द।', annual: 'वार्षिक', annualDesc: 'एक बार वार्षिक भुगतान।', bestValue: 'सर्वोत्तम मूल्य', playBilling: 'Google Play सुरक्षित भुगतान', stripeBilling: 'Stripe भुगतान (वेब)', checkoutSuccess: 'सदस्यता पूर्ण!', checkoutError: 'चेकआउट शुरू नहीं हो सका।', backToPlans: 'प्लान पर वापस' },
  onboarding: { step1Title: 'पूर्ण नियंत्रण', step1Desc: 'खर्च, कार्ड और आय एक जगह।', step2Title: 'कृत्रिम बुद्धिमत्ता', step2Desc: 'Savi AI से व्यक्तिगत विश्लेषण।', step3Title: 'सुरक्षा और प्लान', step3Desc: 'सुरक्षित डेटा, किफायती प्लान।', next: 'आगे', start: 'शुरू करें' },
  errors: { GENERIC: 'कुछ गलत हुआ। पुनः प्रयास करें।', PLAY_PRODUCT_UNKNOWN: 'Google Play पर उत्पाद पहचाना नहीं गया।', PLAY_SUBSCRIPTION_INACTIVE: 'यह सदस्यता Google Play पर सक्रिय नहीं है।', PLAY_PURCHASE_LINKED_TO_OTHER_ACCOUNT: 'यह खरीद पहले से दूसरे FinSavior खाते से जुड़ी है।', PLAY_BILLING_NOT_CONFIGURED: 'Google Play भुगतान अभी उपलब्ध नहीं है।', PLAY_VERIFY_FAILED: 'Google Play पर खरीद सत्यापित नहीं हो सकी। पुनः प्रयास करें।', PLAY_MANAGED_IN_STORE: 'Google Play सदस्यताएँ Play Store में प्रबंधित होती हैं।', SUBSCRIPTION_OTHER_PROVIDER: 'आपकी दूसरे प्रदाता से सक्रिय सदस्यता है। पहले उसे रद्द करें।', WHATSAPP_PAID_ONLY: 'WhatsApp एकीकरण केवल paid plans पर उपलब्ध है। अपग्रेड करें।', WHATSAPP_SUBSCRIBERS_ONLY: 'यह सुविधा subscribers के लिए है। paid plan पर विचार करें।', WHATSAPP_DISABLE_ERROR: 'WhatsApp एकीकरण disable नहीं हो सका।', WHATSAPP_MESSAGE_LIMIT: 'आप अपने plan की WhatsApp message सीमा तक पहुँच गए।', WHATSAPP_DISABLED: 'WhatsApp disabled है। profile settings में enable करें।' },
};

const ar = {
  common: { loading: 'جاري التحميل...', save: 'حفظ', cancel: 'إلغاء', back: 'رجوع', error: 'خطأ', success: 'نجاح', continue: 'متابعة', skip: 'تخطي', or: 'أو' },
  language: { title: 'اللغة', select: 'اختر اللغة', autoDetected: 'تم اكتشاف لغة جهازك.' },
  auth: { welcome: 'حرية مالك تبدأ هنا', login: 'تسجيل الدخول', loggingIn: 'جاري الدخول...', username: 'المستخدم أو البريد', password: 'كلمة المرور', rememberMe: 'البقاء متصلاً', forgotPassword: 'نسيت كلمة المرور', google: 'Google', noAccount: 'ليس لديك حساب؟', signUp: 'إنشاء حساب', needHelp: 'تحتاج مساعدة؟', loginFailed: 'فشل تسجيل الدخول.', googleFailed: 'فشل تسجيل Google.', continueWith: 'أو تابع مع' },
  nav: { welcome: 'مرحباً،', summary: 'ملخص', debits: 'مصروفات', cards: 'بطاقات', assets: 'دخل', goals: 'أهداف', ai: 'ذكاء', plans: 'باقات مميزة', categories: 'فئات', account: 'حسابي', help: 'مساعدة', logout: 'خروج', coins: 'عملات' },
  account: { settings: 'إعدادات الحساب', language: 'لغة التطبيق', changePassword: 'تغيير كلمة المرور', viewPlans: 'عرض الباقات', managePlaySubscription: 'إدارة في Play Store', cancelSubscription: 'إلغاء الاشتراك', reactivateSubscription: 'إعادة تفعيل الاشتراك', playSubscriptionHint: 'اشتراكات Android تُدار في Google Play.' },
  plans: { title: 'باقات FinSavior', subtitle: 'اختر الباقة المناسبة لرحلتك المالية.', current: 'الباقة الحالية', upgrade: 'التبديل لهذه الباقة', free: 'باقة مجانية', popular: 'شائع', trial: '7 أيام مجاناً', perMonth: '/شهر', perYear: '/سنة', orYearly: 'أو {{price}}/سنة (وفر!)', trialNote: '* التجربة المجانية للاشتراك الأول فقط.', chooseCycle: 'دورة الفوترة', chooseCycleDesc: 'اختر طريقة الدفع لـ {{plan}}.', monthly: 'شهري', monthlyDesc: 'فوترة شهرية، إلغاء في أي وقت.', annual: 'سنوي', annualDesc: 'دفعة سنوية واحدة.', bestValue: 'أفضل قيمة', playBilling: 'دفع آمن عبر Google Play', stripeBilling: 'دفع عبر Stripe (ويب)', checkoutSuccess: 'اكتمل الاشتراك!', checkoutError: 'تعذر بدء الدفع.', backToPlans: 'العودة للباقات' },
  onboarding: { step1Title: 'تحكم كامل', step1Desc: 'أدر مصروفاتك وبطاقاتك ودخلك في مكان واحد.', step2Title: 'ذكاء اصطناعي', step2Desc: 'تحليلات مالية مخصصة مع Savi AI.', step3Title: 'الأمان والباقات', step3Desc: 'بياناتك محمية وباقات مناسبة.', next: 'التالي', start: 'ابدأ' },
  errors: { GENERIC: 'حدث خطأ ما. حاول مرة أخرى.', PLAY_PRODUCT_UNKNOWN: 'منتج غير معروف في Google Play.', PLAY_SUBSCRIPTION_INACTIVE: 'هذا الاشتراك غير نشط في Google Play.', PLAY_PURCHASE_LINKED_TO_OTHER_ACCOUNT: 'هذه العملية مرتبطة بحساب FinSavior آخر.', PLAY_BILLING_NOT_CONFIGURED: 'مدفوعات Google Play غير متاحة حالياً.', PLAY_VERIFY_FAILED: 'تعذر التحقق من الشراء في Google Play. حاول مجدداً.', PLAY_MANAGED_IN_STORE: 'اشتراكات Google Play تُدار في متجر Play.', SUBSCRIPTION_OTHER_PROVIDER: 'لديك اشتراك نشط مع مزود آخر. ألغه أولاً.', WHATSAPP_PAID_ONLY: 'تكامل WhatsApp متاح فقط في الخطط المدفوعة. قم بالترقية لاستخدامه.', WHATSAPP_SUBSCRIBERS_ONLY: 'هذه الميزة للمشتركين. فكر في خطة مدفوعة.', WHATSAPP_DISABLE_ERROR: 'فشل تعطيل تكامل WhatsApp.', WHATSAPP_MESSAGE_LIMIT: 'وصلت إلى حد رسائل WhatsApp في خطتك.', WHATSAPP_DISABLED: 'WhatsApp معطّل. فعّله من إعدادات الملف الشخصي.' },
};

const id = {
  common: { loading: 'Memuat...', save: 'Simpan', cancel: 'Batal', back: 'Kembali', error: 'Kesalahan', success: 'Berhasil', continue: 'Lanjut', skip: 'Lewati', or: 'Atau' },
  language: { title: 'Bahasa', select: 'Pilih bahasa', autoDetected: 'Kami mendeteksi bahasa perangkat Anda.' },
  auth: { welcome: 'Kebebasan finansial Anda dimulai di sini', login: 'Masuk', loggingIn: 'Masuk...', username: 'Pengguna atau email', password: 'Kata sandi', rememberMe: 'Tetap masuk', forgotPassword: 'Lupa kata sandi', google: 'Google', noAccount: 'Belum punya akun?', signUp: 'Daftar', needHelp: 'Butuh bantuan?', loginFailed: 'Gagal masuk.', googleFailed: 'Gagal masuk dengan Google.', continueWith: 'Atau lanjutkan dengan' },
  nav: { welcome: 'Selamat datang,', summary: 'Ringkasan', debits: 'Pengeluaran', cards: 'Kartu', assets: 'Pemasukan', goals: 'Target', ai: 'AI', plans: 'Paket Premium', categories: 'Kategori', account: 'Akun Saya', help: 'Bantuan', logout: 'Keluar', coins: 'koin' },
  account: { settings: 'Pengaturan Akun', language: 'Bahasa aplikasi', changePassword: 'Ubah Kata Sandi', viewPlans: 'Lihat Paket', managePlaySubscription: 'Kelola di Play Store', cancelSubscription: 'Batalkan Langganan', reactivateSubscription: 'Aktifkan Kembali', playSubscriptionHint: 'Langganan Android dikelola di Google Play.' },
  plans: { title: 'Paket FinSavior', subtitle: 'Pilih paket terbaik untuk perjalanan finansial Anda.', current: 'PAKET SAAT INI', upgrade: 'GANTI KE PAKET INI', free: 'PAKET GRATIS', popular: 'Populer', trial: '7 Hari Gratis', perMonth: '/bulan', perYear: '/tahun', orYearly: 'atau {{price}}/tahun (Hemat!)', trialNote: '* Uji coba gratis hanya untuk langganan pertama.', chooseCycle: 'Pilih siklus', chooseCycleDesc: 'Pilih penagihan untuk {{plan}}.', monthly: 'Bulanan', monthlyDesc: 'Tagihan bulanan, batalkan kapan saja.', annual: 'Tahunan', annualDesc: 'Pembayaran tahunan sekali.', bestValue: 'Nilai Terbaik', playBilling: 'Pembayaran aman via Google Play', stripeBilling: 'Pembayaran via Stripe (web)', checkoutSuccess: 'Langganan selesai!', checkoutError: 'Gagal memulai pembayaran.', backToPlans: 'Kembali ke paket' },
  onboarding: { step1Title: 'Kontrol Penuh', step1Desc: 'Kelola pengeluaran, kartu, dan pemasukan di satu tempat.', step2Title: 'Kecerdasan Buatan', step2Desc: 'Analisis finansial personal dengan Savi AI.', step3Title: 'Keamanan & Paket', step3Desc: 'Data terlindungi dengan paket terjangkau.', next: 'Berikutnya', start: 'Mulai' },
  errors: { GENERIC: 'Terjadi kesalahan. Silakan coba lagi.', PLAY_PRODUCT_UNKNOWN: 'Produk tidak dikenali di Google Play.', PLAY_SUBSCRIPTION_INACTIVE: 'Langganan ini tidak aktif di Google Play.', PLAY_PURCHASE_LINKED_TO_OTHER_ACCOUNT: 'Pembelian ini sudah terhubung ke akun FinSavior lain.', PLAY_BILLING_NOT_CONFIGURED: 'Pembayaran Google Play sedang tidak tersedia.', PLAY_VERIFY_FAILED: 'Tidak dapat memvalidasi pembelian di Google Play. Coba lagi.', PLAY_MANAGED_IN_STORE: 'Langganan Google Play dikelola di Play Store.', SUBSCRIPTION_OTHER_PROVIDER: 'Anda sudah punya langganan aktif dari penyedia lain. Batalkan dulu.', WHATSAPP_PAID_ONLY: 'Integrasi WhatsApp hanya tersedia di paket berbayar. Upgrade untuk menggunakan.', WHATSAPP_SUBSCRIBERS_ONLY: 'Fitur ini untuk pelanggan berlangganan. Pertimbangkan paket berbayar.', WHATSAPP_DISABLE_ERROR: 'Gagal menonaktifkan integrasi WhatsApp.', WHATSAPP_MESSAGE_LIMIT: 'Anda mencapai batas pesan WhatsApp paket Anda.', WHATSAPP_DISABLED: 'WhatsApp dinonaktifkan. Aktifkan di pengaturan profil.' },
};

const baseByLocale: Record<string, object> = {
  'pt-BR': ptBR,
  'en-US': enUS,
  es,
  fr,
  'zh-CN': zhCN,
  ja,
  de,
  it,
  ko,
  hi,
  ar,
  id,
};

const remainingMonthTranslations: Record<string, { remainingMonth: string; remainingMonthHint: string; remainingUnavailable: string }> = {
  'pt-BR': { remainingMonth: 'Falta pagar no mês', remainingMonthHint: 'Despesas em aberto e faturas, descontados os pagamentos de cada cartão.', remainingUnavailable: 'Indisponível' },
  'en-US': { remainingMonth: 'Remaining this month', remainingMonthHint: 'Unpaid bills and card balances, less payments made on each card.', remainingUnavailable: 'Unavailable' },
  es: { remainingMonth: 'Pendiente del mes', remainingMonthHint: 'Gastos pendientes y saldos de tarjetas, descontando sus pagos.', remainingUnavailable: 'No disponible' },
  fr: { remainingMonth: 'Reste à payer ce mois-ci', remainingMonthHint: 'Dépenses impayées et soldes des cartes, déduction faite des paiements.', remainingUnavailable: 'Indisponible' },
};

const advanceYearTranslations: Record<string, Record<string, string>> = {
  'pt-BR': {
    title: 'Planeje {{year}} com suas contas fixas',
    description: 'Gere agora os lançamentos das contas fixas ativas com geração anual para o próximo ano.',
    action: 'Antecipar contas de {{year}}',
    viewJanuary: 'Planejar janeiro de {{year}}',
    confirm: 'Serão criados lançamentos reais de janeiro a dezembro para todas as contas fixas anuais ativas, incluindo despesas, cartões e rendas. Contas mensais não serão incluídas. Meses existentes serão preservados; meses excluídos poderão ser recriados.',
    confirmAction: 'Gerar lançamentos',
    success: '{{count}} lançamento(s) criado(s) para {{year}}. Os existentes foram preservados.',
    failure: 'Não foi possível gerar as contas do próximo ano. Tente novamente.',
    refreshFailure: 'Lançamentos criados, mas não foi possível atualizar o resumo. Recarregue a página.',
  },
  'en-US': {
    title: 'Plan {{year}} with your recurring bills',
    description: 'Generate next year’s entries now for active recurring bills using annual generation.',
    action: 'Generate {{year}} bills early',
    viewJanuary: 'Plan January {{year}}',
    confirm: 'Real entries from January through December will be created for all active annual recurring bills, including expenses, cards and income. Monthly bills are not included. Existing months are preserved; deleted months may be recreated.',
    confirmAction: 'Generate entries',
    success: '{{count}} entries created for {{year}}. Existing entries were preserved.',
    failure: 'Could not generate next year’s bills. Please try again.',
    refreshFailure: 'Entries were created, but the dashboard could not be refreshed. Reload the page.',
  },
  es: {
    title: 'Planifica {{year}} con tus pagos recurrentes',
    description: 'Genera ahora los registros del próximo año para los pagos activos de generación anual.',
    action: 'Anticipar pagos de {{year}}',
    viewJanuary: 'Planificar enero de {{year}}',
    confirm: 'Se crearán registros reales de enero a diciembre para todos los pagos activos de generación anual, incluidos gastos, tarjetas e ingresos. No se incluyen pagos mensuales. Se conservarán los meses existentes; los eliminados pueden recrearse.',
    confirmAction: 'Generar registros',
    success: 'Se crearon {{count}} registros para {{year}}. Los existentes se conservaron.',
    failure: 'No se pudieron generar los pagos del próximo año. Inténtalo de nuevo.',
    refreshFailure: 'Se crearon los registros, pero no se pudo actualizar el panel. Recarga la página.',
  },
  fr: {
    title: 'Planifiez {{year}} avec vos dépenses récurrentes',
    description: 'Générez dès maintenant les écritures de l’année prochaine pour les dépenses actives à génération annuelle.',
    action: 'Anticiper les écritures de {{year}}',
    viewJanuary: 'Planifier janvier {{year}}',
    confirm: 'Des écritures réelles de janvier à décembre seront créées pour toutes les dépenses actives à génération annuelle, y compris les cartes et les revenus. Les dépenses mensuelles sont exclues. Les mois existants sont conservés ; les mois supprimés peuvent être recréés.',
    confirmAction: 'Générer les écritures',
    success: '{{count}} écriture(s) créée(s) pour {{year}}. Les écritures existantes ont été conservées.',
    failure: 'Impossible de générer les écritures de l’année prochaine. Réessayez.',
    refreshFailure: 'Écritures créées, mais le tableau de bord n’a pas pu être actualisé. Rechargez la page.',
  },
};

const cardBillPreviewTranslations: Record<string, Record<string, string>> = {
  'pt-BR': {
    title: 'Despesas nos cartões neste mês',
    description: 'Estes lançamentos fazem parte das faturas e não estão incluídos no total de débitos acima. Toque para abrir o cartão.',
    unknownCard: 'Cartão não identificado',
    loadError: 'Não foi possível carregar as despesas dos cartões para este mês.',
    retry: 'Tentar novamente',
  },
  'en-US': {
    title: 'Card expenses this month',
    description: 'These entries belong to card statements and are not included in the debit total above. Select one to open its card.',
    unknownCard: 'Unknown card',
    loadError: 'Could not load card expenses for this month.',
    retry: 'Try again',
  },
  es: {
    title: 'Gastos en tarjetas este mes',
    description: 'Estos registros pertenecen a las tarjetas y no están incluidos en el total de débitos anterior. Selecciona uno para abrir su tarjeta.',
    unknownCard: 'Tarjeta no identificada',
    loadError: 'No se pudieron cargar los gastos de las tarjetas de este mes.',
    retry: 'Intentar de nuevo',
  },
  fr: {
    title: 'Dépenses par carte ce mois-ci',
    description: 'Ces écritures figurent sur les relevés de carte et ne sont pas incluses dans le total des débits ci-dessus. Sélectionnez-en une pour ouvrir sa carte.',
    unknownCard: 'Carte non identifiée',
    loadError: 'Impossible de charger les dépenses par carte pour ce mois.',
    retry: 'Réessayer',
  },
};

export const resources = Object.fromEntries(
  Object.entries(baseByLocale).map(([locale, base]) => [
    locale,
    { translation: deepMerge(
      deepMerge(base as Record<string, unknown>, (appContentByLocale[locale] || {}) as Record<string, unknown>),
      { dashboard: remainingMonthTranslations[locale] || remainingMonthTranslations['en-US'],
        advanceYear: advanceYearTranslations[locale] || advanceYearTranslations['en-US'],
        cardBillPreview: cardBillPreviewTranslations[locale] || cardBillPreviewTranslations['en-US'] }
    ) },
  ])
) as typeof baseByLocale extends Record<infer K, unknown> ? Record<K & string, { translation: object }> : never;

export type AppLocale = keyof typeof resources;

export const SUPPORTED_LOCALES: { code: AppLocale; label: string; nativeLabel: string }[] = [
  { code: 'pt-BR', label: 'Portuguese (Brazil)', nativeLabel: 'Português (BR)' },
  { code: 'en-US', label: 'English (US)', nativeLabel: 'English' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español' },
  { code: 'fr', label: 'French', nativeLabel: 'Français' },
  { code: 'zh-CN', label: 'Chinese (Simplified)', nativeLabel: '简体中文' },
  { code: 'ja', label: 'Japanese', nativeLabel: '日本語' },
  { code: 'de', label: 'German', nativeLabel: 'Deutsch' },
  { code: 'it', label: 'Italian', nativeLabel: 'Italiano' },
  { code: 'ko', label: 'Korean', nativeLabel: '한국어' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية' },
  { code: 'id', label: 'Indonesian', nativeLabel: 'Bahasa Indonesia' },
];
