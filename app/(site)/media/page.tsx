import type { Metadata } from 'next'
import { getAudioTracks } from '@/lib/cms/queries'
import MediaClient from '@/components/site/media-client'

export const metadata: Metadata = {
  title: 'Media',
  description: 'Listen to Preachings, Tafseer, Quran recitation and more from Widestway.',
}

const Media = async () => {
  const tracks = await getAudioTracks()
  return <MediaClient tracks={tracks} />
}

export default Media
