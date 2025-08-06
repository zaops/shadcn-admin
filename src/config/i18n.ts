// 定义支持的语言类型
export type Language = 'zh-CN' | 'en-US';

// 定义翻译键的类型
export type TranslationKey = 
  | 'dashboard'
  | 'overview'
  | 'download'
  | 'totalRevenue'
  | 'fromLastMonth'
  | 'subscriptions'
  | 'sales'
  | 'activeNow'
  | 'sinceLastHour'
  | 'recentSales'
  | 'recentSalesDesc'
  | 'analytics'
  | 'reports'
  | 'notifications'
  | 'userList'
  | 'manageUsers'
  | 'tasks'
  | 'tasksList'
  | 'settings'
  | 'manageAccount'
  | 'profile'
  | 'account'
  | 'appearance'
  | 'display'
  | 'appIntegrations'
  | 'appsList'
  | 'filterApps'
  | 'allApps'
  | 'connected'
  | 'notConnected'
  | 'ascending'
  | 'descending'
  | 'connect'
  | 'inbox'
  | 'searchChat'
  | 'typeMessage'
  | 'sendMessage'
  | 'yourMessages'
  | 'startChat'
  | 'termsOfService'
  | 'privacyPolicy'
  | 'login'
  | 'loginDesc'
  | 'switchLanguage';

// 定义翻译对象的类型
export type Translations = {
  [key in TranslationKey]: string;
};

// 定义所有语言的翻译
export const translations: Record<Language, Translations> = {
  'en-US': {
    dashboard: 'Dashboard',
    overview: 'Overview',
    download: 'Download',
    totalRevenue: 'Total Revenue',
    fromLastMonth: '+20.1% from last month',
    subscriptions: 'Subscriptions',
    sales: 'Sales',
    activeNow: 'Active Now',
    sinceLastHour: '+201 since last hour',
    recentSales: 'Recent Sales',
    recentSalesDesc: 'You made 265 sales this month.',
    analytics: 'Analytics',
    reports: 'Reports',
    notifications: 'Notifications',
    userList: 'User List',
    manageUsers: 'Manage your users and their roles here.',
    tasks: 'Tasks',
    tasksList: 'Here\'s a list of your tasks for this month!',
    settings: 'Settings',
    manageAccount: 'Manage your account settings and set e-mail preferences.',
    profile: 'Profile',
    account: 'Account',
    appearance: 'Appearance',
    display: 'Display',
    appIntegrations: 'App Integrations',
    appsList: 'Here\'s a list of your apps for the integration!',
    filterApps: 'Filter apps...',
    allApps: 'All Apps',
    connected: 'Connected',
    notConnected: 'Not Connected',
    ascending: 'Ascending',
    descending: 'Descending',
    connect: 'Connect',
    inbox: 'Inbox',
    searchChat: 'Search chat...',
    typeMessage: 'Type your messages...',
    sendMessage: 'Send message',
    yourMessages: 'Your messages',
    startChat: 'Send a message to start a chat.',
    termsOfService: 'Terms of Service',
    privacyPolicy: 'Privacy Policy',
    login: 'Login',
    loginDesc: 'Enter your email and password below to log into your account',
    switchLanguage: 'Switch language'
  },
  'zh-CN': {
    dashboard: '仪表盘',
    overview: '概览',
    download: '下载',
    totalRevenue: '总收入',
    fromLastMonth: '较上月增长20.1%',
    subscriptions: '订阅数',
    sales: '销售额',
    activeNow: '当前活跃',
    sinceLastHour: '较上小时增加201',
    recentSales: '最近销售',
    recentSalesDesc: '本月您已完成265笔销售。',
    analytics: '分析',
    reports: '报告',
    notifications: '通知',
    userList: '用户列表',
    manageUsers: '在此管理您的用户及其角色。',
    tasks: '任务',
    tasksList: '这是您本月的任务列表！',
    settings: '设置',
    manageAccount: '管理您的账户设置和电子邮件首选项。',
    profile: '个人资料',
    account: '账户',
    appearance: '外观',
    display: '显示',
    appIntegrations: '应用集成',
    appsList: '这是您的集成应用列表！',
    filterApps: '筛选应用...',
    allApps: '所有应用',
    connected: '已连接',
    notConnected: '未连接',
    ascending: '升序',
    descending: '降序',
    connect: '连接',
    inbox: '收件箱',
    searchChat: '搜索聊天...',
    typeMessage: '输入您的消息...',
    sendMessage: '发送消息',
    yourMessages: '您的消息',
    startChat: '发送消息开始聊天。',
    termsOfService: '服务条款',
    privacyPolicy: '隐私政策',
    login: '登录',
    loginDesc: '在下方输入您的电子邮件和密码登录您的账户',
    switchLanguage: '切换语言'
  }
};