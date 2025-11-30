import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { createClient } from '@/utils/supabase/client'
import type { Establishment } from '@/types/types'

interface TranslationResponse {
  responseData: {
    translatedText: string
  }
}

export const useTranslatedDescription = (establishment?: Establishment) => {
  const { i18n } = useTranslation()
  const [translated, setTranslated] = useState<string>('')
  const supabase = createClient()

  useEffect(() => {
    const translateOnceAndSave = async () => {
      if (!establishment?.id || !establishment.description) return

      const lang = i18n.language
      const column =
        lang === 'german'
          ? 'description_de'
          : lang === 'bosnian'
          ? 'description_bs'
          : 'description'

      const { data, error } = await supabase
        .from('establishments')
        .select(column)
        .eq('id', establishment.id)
        .single()

      if (error) {
        console.error('Greška prilikom čitanja iz baze:', error)
        return
      }

    const typedData = data as {
        description: string | null
        description_bs: string | null
        description_de: string | null
    }
     if (typedData[column]) {
        setTranslated(typedData[column])
        return
      }

      let translatedText = establishment.description
      try {
        const fromLang = 'en'
        const toLang =
          lang === 'german' ? 'de' : lang === 'bosnian' ? 'bs' : 'en'

        const res = await fetch(
          `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
            establishment.description
          )}&langpair=${fromLang}|${toLang}`
        )
        const json = (await res.json()) as TranslationResponse
        translatedText = json.responseData.translatedText
      } catch (err) {
        console.warn('Prevod nije uspio, koristi original:', err)
      }

      setTranslated(translatedText)

      const { error: updateError } = await supabase
        .from('establishments')
        .update({ [column]: translatedText })
        .eq('id', establishment.id)

      if (updateError) console.error('Greška prilikom snimanja prijevoda:', updateError)
    }

    void translateOnceAndSave()
  }, [establishment?.id, i18n.language])

  return translated
}
