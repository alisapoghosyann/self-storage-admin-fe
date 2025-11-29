import Editor from '@/app/components/templates/editor-page';

interface PageProps {
  params: Promise<{ id: string }>;
}

const DocumentTemplatePage = async ({ params }: PageProps) => {
  const { id } = await params;

  return (
    <Editor
      templateId={id === 'new' ? undefined : id}
      isCreate={id === 'new'}
    />
  );
};

export default DocumentTemplatePage;
