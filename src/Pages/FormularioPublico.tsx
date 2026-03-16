import { useEffect, useMemo, useState } from 'react'
import { TiposDeInput, type FormSchema } from '../@Types/Inputs'

type Props = {
    fileName?: string
}

function FormularioPublico({ fileName = 'pesquisa_de_satisfacao.json' }: Props) {
    const [formSchema, setFormSchema] = useState<FormSchema | null>(null)
    const [answers, setAnswers] = useState<Record<string, any>>({})
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function carregarFormulario() {
            try {
                const response = await fetch(`/${fileName}`)
                const data : FormSchema = await response.json()
                setFormSchema(data)
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }

        carregarFormulario()
    }, [fileName])

    function updateTextAnswer(fieldId: string, value: string) {
        setAnswers((prev) => ({ ...prev, [fieldId]: value }))
    }

    function updateRadioAnswer(fieldId: string, value: string) {
        setAnswers((prev) => ({ ...prev, [fieldId]: value }))
    }

    function updateCheckboxAnswer(fieldId: string, value: string, checked: boolean) {
        setAnswers((prev) => {
            const current = Array.isArray(prev[fieldId]) ? prev[fieldId] : []

            return {
                ...prev,
                [fieldId]: checked
                    ? [...current, value]
                    : current.filter((item: string) => item !== value)
            }
        })
    }

    const preview = useMemo(() => JSON.stringify(answers, null, 2), [answers])

    const style = `
        html, body, #root {
            margin: 0;
            min-height: 100%;
            font-family: Inter, Arial, Helvetica, sans-serif;
            background: #eef2f7;
        }

        * {
            box-sizing: border-box;
        }

        button, input, select, textarea {
            font: inherit;
        }

        .publicContainer {
            min-height: 100vh;
            display: flex;
            justify-content: center;
            padding: 40px 20px;
            background:
                radial-gradient(circle at top left, #f8fbff 0%, #eef2f7 45%, #e8edf5 100%);
        }

        .publicCard {
            width: 100%;
            max-width: 860px;
            background: ${formSchema?.styles.cardColor ?? '#ffffff'};
            color: ${formSchema?.styles.textColor ?? '#111827'};
            border-radius: ${formSchema?.styles.borderRadius ?? '24px'};
            padding: 36px;
            box-shadow:
                0 20px 50px rgba(15, 23, 42, 0.10),
                0 4px 14px rgba(15, 23, 42, 0.05);
            border: 1px solid rgba(226, 232, 240, 0.9);
        }

        .publicHeader {
            margin-bottom: 28px;
        }

        .publicTitle {
            font-size: 38px;
            line-height: 1.1;
            font-weight: 800;
            margin: 0 0 8px 0;
            color: #0f172a;
            letter-spacing: -0.02em;
        }

        .publicSubtitle {
            margin: 0;
            color: #64748b;
            font-size: 16px;
            line-height: 1.5;
        }

        .publicForm {
            display: flex;
            flex-direction: column;
            gap: 24px;
        }

        .publicField {
            padding: 22px;
            border-radius: 18px;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            transition: 0.2s ease;
        }

        .publicField:hover {
            border-color: #cbd5e1;
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.04);
        }

        .publicLabelRow {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 14px;
            flex-wrap: wrap;
        }

        .publicLabel {
            display: block;
            font-weight: 800;
            font-size: 22px;
            line-height: 1.3;
            color: #0f172a;
            margin: 0;
            text-transform: none;
            letter-spacing: -0.01em;
        }

        .requiredMark {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            height: 24px;
            padding: 0 10px;
            border-radius: 999px;
            background: #dbeafe;
            color: #1d4ed8;
            font-size: 12px;
            font-weight: 800;
        }

        .publicTextInput {
            width: 100%;
            height: 54px;
            border: 1px solid #cbd5e1;
            border-radius: 14px;
            padding: 0 16px;
            background: #ffffff;
            color: #0f172a;
            transition: 0.2s ease;
            font-size: 16px;
        }

        .publicTextInput::placeholder {
            color: #94a3b8;
        }

        .publicTextInput:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.12);
        }

        .optionsWrap {
            display: flex;
            gap: 14px 18px;
            flex-wrap: wrap;
        }

        .optionsWrap.column {
            flex-direction: column;
            align-items: stretch;
        }

        .optionsWrap.row {
            flex-direction: row;
            align-items: flex-start;
        }

        .optionLabel {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            min-height: 44px;
            padding: 10px 14px;
            border-radius: 14px;
            background: #ffffff;
            border: 1px solid #dbe2ea;
            cursor: pointer;
            transition: 0.2s ease;
            color: #0f172a;
            font-size: 16px;
            font-weight: 500;
        }

        .optionLabel:hover {
            border-color: #93c5fd;
            background: #f8fbff;
        }

        .optionLabel input {
            margin: 0;
            transform: scale(1.1);
            accent-color: #2563eb;
            cursor: pointer;
        }

        .submitArea {
            display: flex;
            justify-content: flex-start;
            padding-top: 8px;
        }

        .submitButton {
            border: none;
            background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
            color: white;
            border-radius: 14px;
            padding: 14px 24px;
            font-weight: 800;
            font-size: 16px;
            cursor: pointer;
            box-shadow: 0 10px 20px rgba(37, 99, 235, 0.20);
            transition: 0.2s ease;
        }

        .submitButton:hover {
            transform: translateY(-1px);
            box-shadow: 0 14px 24px rgba(37, 99, 235, 0.24);
        }

        .submitButton:active {
            transform: translateY(0);
        }

        .previewSection {
            margin-top: 28px;
            border-top: 1px solid #e2e8f0;
            padding-top: 22px;
        }

        .previewTitle {
            margin: 0 0 12px 0;
            font-size: 15px;
            font-weight: 800;
            color: #334155;
        }

        .jsonPreview {
            margin: 0;
            background: #0f172a;
            color: #e2e8f0;
            padding: 18px;
            border-radius: 16px;
            overflow: auto;
            font-size: 12px;
            line-height: 1.6;
            box-shadow: inset 0 1px 0 rgba(255,255,255,0.04);
        }

        .loadingState,
        .errorState {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
            color: #334155;
            font-size: 18px;
            font-weight: 600;
            background: #eef2f7;
        }

        @media (max-width: 768px) {
            .publicContainer {
                padding: 20px 12px;
            }

            .publicCard {
                padding: 22px;
                border-radius: 20px;
            }

            .publicTitle {
                font-size: 30px;
            }

            .publicField {
                padding: 18px;
            }

            .publicLabel {
                font-size: 20px;
            }

            .optionLabel {
                width: 100%;
            }

            .submitArea {
                justify-content: stretch;
            }

            .submitButton {
                width: 100%;
            }
        }
    `

    if (loading) {
        return (
            <>
                <style>{style}</style>
                <div className='loadingState'>Carregando formulário...</div>
            </>
        )
    }

    if (!formSchema) {
        return (
            <>
                <style>{style}</style>
                <div className='errorState'>Não foi possível carregar o formulário.</div>
            </>
        )
    }

    return (
        <>
            <style>{style}</style>

            <div className='publicContainer'>
                <div className='publicCard'>
                    <div className='publicHeader'>
                        <h1 className='publicTitle'>{formSchema.title}</h1>
                        <p className='publicSubtitle'>
                            Preencha os campos abaixo. Sua resposta é importante.
                        </p>
                    </div>

                    <div className='publicForm'>
                        {formSchema.fields.map((field) => (
                            <div key={field.id} className='publicField'>
                                <div className='publicLabelRow'>
                                    <label className='publicLabel'>{field.label}</label>
                                    {field.configs.required && (
                                        <span className='requiredMark'>Obrigatório</span>
                                    )}
                                </div>

                                {field.tipo === TiposDeInput.TEXT && (
                                    <input
                                        className='publicTextInput'
                                        placeholder={field.configs.placeHolder}
                                        onChange={(e) => updateTextAnswer(field.id, e.target.value)}
                                    />
                                )}

                                {field.tipo === TiposDeInput.RADIO_GROUP && (
                                    <div className={`optionsWrap ${field.configs.direction ?? 'column'}`}>
                                        {field.options?.map((option) => (
                                            <label key={option.id} className='optionLabel'>
                                                <input
                                                    type='radio'
                                                    name={field.id}
                                                    value={option.value}
                                                    onChange={() =>
                                                        updateRadioAnswer(field.id, option.value)
                                                    }
                                                />
                                                <span>{option.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                )}

                                {field.tipo === TiposDeInput.CHECKBOX_GROUP && (
                                    <div className={`optionsWrap ${field.configs.direction ?? 'column'}`}>
                                        {field.options?.map((option) => (
                                            <label key={option.id} className='optionLabel'>
                                                <input
                                                    type='checkbox'
                                                    value={option.value}
                                                    onChange={(e) =>
                                                        updateCheckboxAnswer(
                                                            field.id,
                                                            option.value,
                                                            e.target.checked
                                                        )
                                                    }
                                                />
                                                <span>{option.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        <div className='submitArea'>
                            <button
                                className='submitButton'
                                type='button'
                                onClick={() => console.log('respostas', answers)}
                            >
                                Enviar resposta
                            </button>
                        </div>
                    </div>

                    <div className='previewSection'>
                        <p className='previewTitle'>Preview das respostas</p>
                        <pre className='jsonPreview'>{preview}</pre>
                    </div>
                </div>
            </div>
        </>
    )
}

export default FormularioPublico