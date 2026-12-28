import {
  DocumentInternationalizationMenu,
  type DocumentInternationalizationMenuProps,
} from '@sanity/document-internationalization'
import {Card, Text} from '@sanity/ui'
import {usePerspective} from 'sanity'
import {useEditState} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
import {canTranslateDevotional} from '../languages'

/** Keep legacy language assignment inside Sanity's form/draft workflow. */
export function DevotionalTranslations(props: DocumentInternationalizationMenuProps) {
  const {selectedReleaseId} = usePerspective()
  const {draft, published, version} = useEditState(
    props.documentId,
    props.schemaType.name,
    'default',
    selectedReleaseId,
  )
  if (!canTranslateDevotional({version, draft, published})) {
    return (
      <Card padding={3} radius={2} tone="caution">
        <Text size={1}>Confirm the language in Details to enable translations.</Text>
      </Card>
    )
  }

  return <DocumentInternationalizationMenu {...props} />
}
