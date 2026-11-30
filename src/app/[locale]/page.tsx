import { use } from "react"
import { useTranslations } from "next-intl"
import { setRequestLocale } from "next-intl/server"

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params)
  setRequestLocale(locale)

  const t = useTranslations("HomePage")
  return <h1>{t("title")}</h1>
}
