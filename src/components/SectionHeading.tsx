type SectionHeadingProps = {
  titleId: string
  titleClassName?: string
  intro: {
    eyebrow: string
    title: string
    accent: string
    description: string
  }
}

export function SectionHeading({ titleId, titleClassName, intro }: SectionHeadingProps) {
  const { eyebrow, title, accent, description } = intro

  return (
    <>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 id={titleId} className={titleClassName ? `section-title ${titleClassName}` : 'section-title'}>
        {title}{' '}
        <em className="font-display font-normal text-cobalt">{accent}</em>
      </h2>
      <p className="section-copy">{description}</p>
    </>
  )
}
