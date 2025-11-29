'use client';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { AutoFocusPlugin } from '@lexical/react/LexicalAutoFocusPlugin';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { MarkdownShortcutPlugin } from '@lexical/react/LexicalMarkdownShortcutPlugin';
import { TRANSFORMERS } from '@lexical/markdown';
import { FormProvider, useForm } from 'react-hook-form';
import html2canvas from 'html2canvas';
import { LexicalEditor } from 'lexical';
import { useEffect, useState } from 'react';
import { VariableDetectionPlugin } from './plugins/variable-detector.plugin';
import { VariableAutocompletePlugin } from './plugins/variabble-autocomplete-plugin';
import { Toolbar } from './components/toolbar';
import { editorConfig } from './configs/config';
import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import TextField from '@/app/elements/input/input';
import { yupResolver } from '@hookform/resolvers/yup';
import { validationSchema } from './configs/validation';
import { useTemplateStore } from '@/store/zustand/template';
import { useRouter } from 'next/navigation';
import { getVariablesByType } from './constants/variables';
import { useTemplateById } from '@/api/templates/get';
import dynamic from 'next/dynamic';
import { toast } from 'react-toastify';
import { useCreateTemplate } from '@/api/templates/create';
import { useUpdateTemplate } from '@/api/templates/update';
import { IDataForTemplateCreate } from '@/api/templates/interfaces';
import { EditorContent } from './components/editor-content';
// import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';

const SelectFacility = dynamic(() => import('@/app/reusable/facility-select'), {
  ssr: false,
});

export interface IEditorForm {
  facilityIds: { value: number; label: string }[];
  name: string;
  variables: string[];
}

interface IEditor {
  isCreate: boolean;
  templateId?: string;
}

export default function Editor({ isCreate = true, templateId }: IEditor) {
  const router = useRouter();
  const { currentTemplate: template, setTemplate } = useTemplateStore();
  const { data: singleTemplateData, isPending: isPendingSingle } =
    useTemplateById(templateId ? +templateId : undefined, isCreate);

  useEffect(() => {
    if (!isCreate && templateId) {
      if (singleTemplateData) {
        if (singleTemplateData.templateFacilities) {
          const templateFacilities =
            singleTemplateData?.templateFacilities.map((facility) => ({
              value: facility.id,
              label: facility.name,
            })) || [];

          setValue('facilityIds', templateFacilities, {
            shouldDirty: true,
            shouldValidate: true,
          });

          setTemplate({ ...template, facilityIds: templateFacilities });
        }

        setTemplate({
          id: `${singleTemplateData.id}`,
          name: singleTemplateData.name,
          type: singleTemplateData.type,
          jsonData: singleTemplateData.jsonFile,
        });
      }
    }
  }, [singleTemplateData, isPendingSingle]);
  const localStorageData = localStorage.getItem('templateForm');
  const methods = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: localStorageData ? JSON.parse(localStorageData) : {},
    values: {
      facilityIds: isCreate ? [] : template.facilityIds,
      name: template.name ? `${template.name} (copy)` : '',
      variables: getVariablesByType(template.type),
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = methods;

  const { data: facilityData } = useGetFacilities();
  const { updateFacility } = useFacilityStore();
  useEffect(() => {
    if (facilityData) {
      const data = facilityData?.map(({ id, name }) => ({ id, name }));
      updateFacility(data);
    }
  }, [facilityData, updateFacility]);

  const [editorInstance, setEditorInstance] = useState<null | LexicalEditor>(
    null,
  );
  const { mutateAsync: createTemplate, isPending: isPendingCreate } =
    useCreateTemplate();
  const { mutateAsync: updateTemplate, isPending: isPendingUpdate } =
    useUpdateTemplate();

  const handleSave = async (formData: IEditorForm) => {
    if (!editorInstance) return;

    const { name, facilityIds, variables } = formData;

    // watch variable extracting
    //     const extractedVariables = $nodesOfType(VariableNode).map((node) =>
    //       node.getTextContent(),
    //     );

    editorInstance.update(async () => {
      const editorState = editorInstance.getEditorState();
      const content = JSON.stringify(editorState.toJSON());
      const editorElement = document.querySelector('.relative.mx-auto');
      if (!editorElement) return;

      try {
        const canvas = await html2canvas(editorElement as HTMLElement, {
          useCORS: true,
          scale: 2,
          windowWidth: 884,
          windowHeight: 1290,
          scrollX: 0,
          scrollY: 0,
          x: 0,
          y: 0,
        });

        const paddedCanvas = document.createElement('canvas');
        paddedCanvas.width = 980;
        paddedCanvas.height = 1386;
        const ctx = paddedCanvas.getContext('2d');

        if (!ctx) return;

        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, paddedCanvas.width, paddedCanvas.height);

        const padding = 48;
        ctx.drawImage(canvas, padding, padding, canvas.width, canvas.height);

        const formData = new FormData();

        const jsonBlob = new Blob([content], { type: 'application/json' });
        const jsonFile = new File([jsonBlob], 'template.json', {
          type: 'application/json',
        });

        formData.append('docTemplate', jsonFile);

        canvas.toBlob(
          async (blob) => {
            if (!blob) {
              return;
            }

            const imageFile = new File(
              [blob],
              `T${Math.round(Math.random() * 10)}.webp`,
              {
                type: 'image/webp',
              },
            );

            formData.append('templateImage', imageFile);

            const finalData: IDataForTemplateCreate = {
              name: name || 'EXAMPLE NAME',
              type: 'agreement',
              docTemplate: formData.get('docTemplate') as File,
              templateImage: formData.get('templateImage') as File,
              variables: variables?.length ? JSON.stringify(variables) : '',
              facilityIds: facilityIds?.length
                ? JSON.stringify(facilityIds[0].value)
                : JSON.stringify([1]),
            };

            if (Object.keys(finalData)?.length > 3) {
              let result;
              if (isCreate) {
                result = await createTemplate(finalData);
              } else {
                result = await updateTemplate({
                  data: finalData,
                  templateId: Number(templateId) as number,
                });
              }

              if (!(isPendingCreate || isPendingUpdate)) {
                if (result && result.message) {
                  toast.success('Data Saved');
                  router.push('/dashboard/templates');
                }
              }
            }
          },
          'image/webp',
          0.9,
        );
      } catch (error) {
        toast.error('Error during Template saving process');
        console.error('Error capturing editor content:', error);
      }
    });
  };
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(handleSave)}
        className="flex h-full flex-col justify-between gap-4"
      >
        <div className="flex flex-col items-center">
          <div className="flex w-[980px] items-start justify-start gap-4">
            <TextField
              {...register('name')}
              placeholder="Template Name"
              id="name"
              label="Template Name"
              isRequired
              className="w-full"
              error={errors.name?.message as string}
            />
            {!!facilityData && !!facilityData?.length && (
              <SelectFacility
                isMulti={true}
                page="Templates"
                isEdit={true}
                className="w-full"
              />
            )}
          </div>

          <LexicalComposer initialConfig={editorConfig}>
            <div className="relative mx-auto mt-4 min-h-[1386px] w-[980px] rounded-lg border bg-white p-12">
              <RichTextPlugin
                contentEditable={
                  <ContentEditable className="min-h-full outline-none" />
                }
                placeholder={
                  <div className="pointer-events-none absolute left-12 top-12 text-gray-400">
                    Enter some rich text...
                  </div>
                }
                ErrorBoundary={LexicalErrorBoundary}
              />
              {/* <OnChangePlugin onChange={handleEditorChange} /> */}
              {/* <HistoryPlugin /> */}
              <AutoFocusPlugin />
              <VariableDetectionPlugin type={template.type} />
              <MarkdownShortcutPlugin transformers={TRANSFORMERS} />
              <VariableAutocompletePlugin />
              <EditorContent
                templateData={template.jsonData}
                setEditorInstance={setEditorInstance}
              />
            </div>
          </LexicalComposer>
          {editorInstance && (
            <Toolbar editor={editorInstance} isCreate={isCreate} />
          )}
        </div>
      </form>
    </FormProvider>
  );
}

{
  /* <button
              type="button"
              className="ms-auto inline-flex contents h-8 w-8 items-center justify-center rounded-lg bg-transparent text-sm text-gray-400 hover:text-gray-900"
              onClick={() => {
                useTemplateStore.getState().clearTemplate();
                reset();
                router.replace('/dashboard/templates');
              }}
            >
              <ChevronLeftIcon />
            </button> */
}
