import {useId} from 'react'
import {Card, Grid, Select, Stack, Text} from '@sanity/ui'
import {Autocomplete} from '@sanity/ui/autocomplete'
import {set, setIfMissing, unset, type ObjectInputProps} from 'sanity'
import {books, dependentFields, formatReference, type ScriptureReference} from '../bible/scripture'

export function ScriptureInput(props: ObjectInputProps<ScriptureReference>) {
  const {value, onChange, readOnly, elementProps, schemaType} = props
  const id = useId()
  const book = books.find((item) => item.id === value?.book)
  const chapterCount = book?.verses.length ?? 0
  const verseCount = book?.verses[(value?.chapter ?? 0) - 1] ?? 0

  function change(field: 'book' | 'chapter' | 'verseStart' | 'verseEnd', next: string | number) {
    const patches = [
      setIfMissing({_type: schemaType.name}),
      next === '' ? unset([field]) : set(next, [field]),
    ]
    if (field === 'book' || field === 'chapter')
      patches.push(...dependentFields(field).map((name) => unset([name])))
    if (field === 'verseStart') patches.push(unset(['verseEnd']))
    onChange(patches)
  }

  function numberSelect(
    field: 'chapter' | 'verseStart' | 'verseEnd',
    label: string,
    max: number,
    min = 1,
  ) {
    return (
      <Stack gap={2}>
        <Text as="label" htmlFor={`${id}-${field}`} size={1} weight="medium">
          {label}
        </Text>
        <Select
          id={`${id}-${field}`}
          value={value?.[field] ?? ''}
          disabled={readOnly || !max}
          onChange={(event) =>
            change(field, event.currentTarget.value ? Number(event.currentTarget.value) : '')
          }
        >
          <option value="">{field === 'verseEnd' ? 'Single verse' : 'Select…'}</option>
          {Array.from({length: Math.max(0, max - min + 1)}, (_, i) => i + min).map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </Select>
      </Stack>
    )
  }

  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Text as="label" htmlFor={elementProps.id} size={1} weight="medium">
          Bible book
        </Text>
        <Autocomplete
          id={elementProps.id}
          ref={elementProps.ref}
          onFocus={elementProps.onFocus}
          onBlur={elementProps.onBlur}
          disabled={readOnly}
          value={value?.book ?? ''}
          options={books.map((item) => ({value: item.id, label: item.name}))}
          filterOption={(query, option) =>
            `${option.label} ${option.value}`.toLowerCase().includes(query.toLowerCase())
          }
          renderOption={(option) => (
            <Card padding={3}>
              <Text size={1}>{option.label}</Text>
            </Card>
          )}
          renderValue={(bookId) => books.find((item) => item.id === bookId)?.name ?? ''}
          onChange={(next) => change('book', next ?? '')}
          placeholder="Search all 66 books…"
        />
      </Stack>
      <Grid gridTemplateColumns={[1, 3]} gap={3}>
        {numberSelect('chapter', 'Chapter', chapterCount)}
        {numberSelect('verseStart', 'Starting verse', verseCount)}
        {numberSelect(
          'verseEnd',
          'Ending verse (optional)',
          value?.verseStart ? verseCount : 0,
          value?.verseStart ?? 1,
        )}
      </Grid>
      <Card padding={3} radius={2} tone="transparent">
        <Text size={1} aria-live="polite">
          {formatReference(value)}
        </Text>
      </Card>
    </Stack>
  )
}
