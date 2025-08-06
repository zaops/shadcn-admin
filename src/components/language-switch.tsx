import { IconCheck, IconLanguage } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/context/language-context'
import { useTranslation } from '@/hooks/useTranslation'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage()
  const { t } = useTranslation()

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' size='icon' className='scale-95 rounded-full'>
          <IconLanguage className='size-[1.2rem]' />
          <span className='sr-only'>{t('switchLanguage')}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuItem onClick={() => setLanguage('zh-CN')}>
          简体中文{' '}
          <IconCheck
            size={14}
            className={cn('ml-auto', language !== 'zh-CN' && 'hidden')}
          />
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('en-US')}>
          English
          <IconCheck
            size={14}
            className={cn('ml-auto', language !== 'en-US' && 'hidden')}
          />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
