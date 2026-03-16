import { useMemo, useState } from 'react'
import {
    TiposDeInput,
    type ConfigInput,
    type FormInput,
    type FormSchema,
    type InputOption,
    type InputTemplate
} from '../../@Types/Inputs'

const templatesDoSistema: InputTemplate[] = [
    {
        name: 'Texto curto',
        idTipo: 1,
        tipo: TiposDeInput.TEXT,
        defaultLabel: 'Nova pergunta de texto',
        defaultConfigs: {
            width: '100%',
            height: '40px',
            placeHolder: 'Digite aqui',
            required: false
        }
    },
    {
        name: 'Escolha única',
        idTipo: 2,
        tipo: TiposDeInput.RADIO_GROUP,
        defaultLabel: 'Nova pergunta de escolha única',
        defaultConfigs: {
            width: '100%',
            height: 'auto',
            required: false,
            direction: 'column'
        },
        defaultOptions: [
            { id: crypto.randomUUID(), label: 'Opção 1', value: 'opcao_1' },
            { id: crypto.randomUUID(), label: 'Opção 2', value: 'opcao_2' }
        ]
    },
    {
        name: 'Múltipla seleção',
        idTipo: 3,
        tipo: TiposDeInput.CHECKBOX_GROUP,
        defaultLabel: 'Nova pergunta de múltipla seleção',
        defaultConfigs: {
            width: '100%',
            height: 'auto',
            required: false,
            direction: 'column'
        },
        defaultOptions: [
            { id: crypto.randomUUID(), label: 'Opção 1', value: 'opcao_1' },
            { id: crypto.randomUUID(), label: 'Opção 2', value: 'opcao_2' }
        ]
    },
    {
        name: 'Avaliação por estrelas',
        idTipo: 4,
        tipo: TiposDeInput.RATING_STARS,
        defaultLabel: 'Como você avalia sua experiência?',
        defaultConfigs: {
            width: '100%',
            height: 'auto',
            required: false,
            maxStars: 5
        }
    }
]

function slugify(text: string) {
    return text
        .toLowerCase()
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\s+/g, '_')
        .replace(/[^a-z0-9_]/g, '')
}

function criarNovaOpcao(labelBase: string, index: number): InputOption {
    const label = `${labelBase} ${index}`

    return {
        id: crypto.randomUUID(),
        label,
        value: slugify(label)
    }
}

function criarNovoCampo(template: InputTemplate): FormInput {
    return {
        id: crypto.randomUUID(),
        name: template.name,
        idTipo: template.idTipo,
        idForm: 0,
        label: template.defaultLabel,
        tipo: template.tipo,
        configs: { ...template.defaultConfigs },
        options: template.defaultOptions
            ? template.defaultOptions.map((option, index) => ({
                  ...option,
                  id: crypto.randomUUID(),
                  value: option.value || slugify(option.label || `opcao_${index + 1}`)
              }))
            : undefined
    }
}

function renderInputByType(input: FormInput) {
    switch (input.tipo) {
        case TiposDeInput.TEXT:
            return (
                <input
                    type='text'
                    placeholder={input.configs.placeHolder}
                    disabled
                    style={{
                        width: input.configs.width,
                        height: input.configs.height,
                        padding: '0 12px',
                        borderRadius: '10px',
                        border: '1px solid #d1d5db',
                        outline: 'none',
                        background: '#ffffff'
                    }}
                />
            )

        case TiposDeInput.RADIO_GROUP:
            return (
                <div
                    style={{
                        display: 'flex',
                        flexDirection: input.configs.direction === 'row' ? 'row' : 'column',
                        gap: '10px',
                        flexWrap: 'wrap'
                    }}
                >
                    {input.options?.map((option) => (
                        <label
                            key={option.id}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            <input type='radio' name={input.id} disabled />
                            <span>{option.label}</span>
                        </label>
                    ))}
                </div>
            )

        case TiposDeInput.CHECKBOX_GROUP:
            return (
                <div
                    style={{
                        display: 'flex',
                        flexDirection: input.configs.direction === 'row' ? 'row' : 'column',
                        gap: '10px',
                        flexWrap: 'wrap'
                    }}
                >
                    {input.options?.map((option) => (
                        <label
                            key={option.id}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            <input type='checkbox' disabled />
                            <span>{option.label}</span>
                        </label>
                    ))}
                </div>
            )

        case TiposDeInput.RATING_STARS:
            return (
                <div
                    className='starsPreview'
                    style={{
                        display: 'flex',
                        gap: '8px',
                        alignItems: 'center',
                        flexWrap: 'wrap'
                    }}
                >
                    {Array.from({ length: input.configs.maxStars ?? 5 }).map((_, index) => (
                        <span
                            key={index}
                            className='starPreviewItem'
                            style={{
                                fontSize: '28px',
                                color: '#f59e0b',
                                lineHeight: 1
                            }}
                        >
                            ★
                        </span>
                    ))}
                </div>
            )

        default:
            return null
    }
}

function FormularioBuild() {
    const [formTitle, setFormTitle] = useState('Novo formulário')
    const [formInputs, setFormInputs] = useState<FormInput[]>([])
    const [draggedInputId, setDraggedInputId] = useState<string | null>(null)
    const [selectedInputId, setSelectedInputId] = useState<string | null>(null)

    const selectedInput = useMemo(
        () => formInputs.find((item) => item.id === selectedInputId) ?? null,
        [formInputs, selectedInputId]
    )

    function gerarSchemaFormulario(): FormSchema {
        return {
            id: slugify(formTitle || 'formulario'),
            title: formTitle,
            createdAt: new Date().toISOString(),
            styles: {
                backgroundColor: '#f3f4f6',
                cardColor: '#ffffff',
                textColor: '#111827',
                borderRadius: '16px'
            },
            fields: formInputs
        }
    }

    function exportarJsonFormulario() {
        const schema = gerarSchemaFormulario()
        const json = JSON.stringify(schema, null, 2)
        const blob = new Blob([json], { type: 'application/json' })
        const url = URL.createObjectURL(blob)

        const a = document.createElement('a')
        a.href = url
        a.download = `${schema.id || 'formulario'}.json`
        a.click()

        URL.revokeObjectURL(url)
    }

    function handleDragStartTemplate(
        e: React.DragEvent<HTMLDivElement>,
        template: InputTemplate
    ) {
        e.dataTransfer.setData('template', JSON.stringify(template))
    }

    function handleDropNoCentro(e: React.DragEvent<HTMLDivElement>) {
        e.preventDefault()

        const templateData = e.dataTransfer.getData('template')
        if (!templateData) return

        const template: InputTemplate = JSON.parse(templateData)
        const novoCampo = criarNovoCampo(template)

        setFormInputs((prev) => [...prev, novoCampo])
        setSelectedInputId(novoCampo.id)
    }

    function handleDragStartFormItem(id: string) {
        setDraggedInputId(id)
    }

    function handleDropOnItem(targetId: string) {
        if (!draggedInputId || draggedInputId === targetId) return

        setFormInputs((prev) => {
            const novaLista = [...prev]
            const fromIndex = novaLista.findIndex((item) => item.id === draggedInputId)
            const toIndex = novaLista.findIndex((item) => item.id === targetId)

            if (fromIndex === -1 || toIndex === -1) return prev

            const [itemMovido] = novaLista.splice(fromIndex, 1)
            novaLista.splice(toIndex, 0, itemMovido)

            return novaLista
        })

        setDraggedInputId(null)
    }

    function handleDragEnd() {
        setDraggedInputId(null)
    }

    function handleRemoverInput(id: string) {
        setFormInputs((prev) => prev.filter((item) => item.id !== id))

        if (selectedInputId === id) {
            setSelectedInputId(null)
        }
    }

    function handleLimparFormulario() {
        setFormInputs([])
        setSelectedInputId(null)
    }

    function atualizarInput(id: string, changes: Partial<FormInput>) {
        setFormInputs((prev) =>
            prev.map((item) => (item.id === id ? { ...item, ...changes } : item))
        )
    }

    function atualizarConfigs(id: string, changes: Partial<ConfigInput>) {
        setFormInputs((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          configs: {
                              ...item.configs,
                              ...changes
                          }
                      }
                    : item
            )
        )
    }

    function adicionarOpcao(inputId: string) {
        setFormInputs((prev) =>
            prev.map((item) => {
                if (item.id !== inputId) return item

                const opcoesAtuais = item.options ?? []
                const novaOpcao = criarNovaOpcao('Opção', opcoesAtuais.length + 1)

                return {
                    ...item,
                    options: [...opcoesAtuais, novaOpcao]
                }
            })
        )
    }

    function atualizarOpcao(inputId: string, optionId: string, label: string) {
        setFormInputs((prev) =>
            prev.map((item) => {
                if (item.id !== inputId) return item

                return {
                    ...item,
                    options: item.options?.map((option) =>
                        option.id === optionId
                            ? {
                                  ...option,
                                  label,
                                  value: slugify(label || 'opcao')
                              }
                            : option
                    )
                }
            })
        )
    }

    function removerOpcao(inputId: string, optionId: string) {
        setFormInputs((prev) =>
            prev.map((item) => {
                if (item.id !== inputId) return item

                return {
                    ...item,
                    options: item.options?.filter((option) => option.id !== optionId)
                }
            })
        )
    }

    const style = `
        html, body, #root {
            height: 100%;
            margin: 0;
        }

        body {
            overflow: hidden;
            font-family: Arial, Helvetica, sans-serif;
            background: #f3f4f6;
            color: #111827;
        }

        * { box-sizing: border-box; }
        button, input, select, textarea { font: inherit; }

        .FormBuildContainer {
            display: flex;
            width: 100%;
            height: 100vh;
            gap: 16px;
            padding: 16px;
            overflow: hidden;
        }

        .formInputs, .formBody, .formConfigs {
            background: #ffffff;
            border-radius: 18px;
            box-shadow: 0 6px 24px rgba(0, 0, 0, 0.08);
            padding: 16px;
            min-height: 0;
        }

        .formInputs {
            width: 25%;
            display: flex;
            flex-direction: column;
            gap: 12px;
            overflow-y: auto;
        }

        .formBody {
            width: 50%;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
        }

        .formConfigs {
            width: 25%;
            overflow-y: auto;
        }

        .sectionTitle {
            font-size: 20px;
            font-weight: 700;
            margin: 0 0 14px 0;
        }

        .topFormInfo {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 16px;
        }

        .inputCard {
            border: 1px solid #e5e7eb;
            border-radius: 14px;
            background: linear-gradient(180deg, #ffffff 0%, #f9fafb 100%);
            padding: 14px;
            cursor: grab;
            transition: 0.2s;
        }

        .inputCard:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.08);
        }

        .inputCardTitle {
            font-size: 15px;
            font-weight: 700;
            margin-bottom: 4px;
        }

        .formHeader {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 14px;
        }

        .formActions {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
        }

        .btn {
            border: none;
            border-radius: 10px;
            padding: 10px 14px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: 0.2s;
        }

        .btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        .btnDanger {
            background: #dc2626;
            color: white;
        }

        .btnDanger:hover:not(:disabled) {
            background: #b91c1c;
        }

        .btnPrimary {
            background: #2563eb;
            color: white;
        }

        .btnPrimary:hover:not(:disabled) {
            background: #1d4ed8;
        }

        .dropZone {
            flex: 1;
            min-height: 0;
            border: 2px dashed #cbd5e1;
            border-radius: 16px;
            padding: 16px;
            background: #f9fafb;
            overflow-y: auto;
        }

        .emptyText {
            color: #6b7280;
            text-align: center;
            padding: 40px 0;
        }

        .formItem {
            background: #fff;
            border: 1px solid #e5e7eb;
            border-radius: 14px;
            padding: 16px;
            margin-bottom: 12px;
            cursor: grab;
            transition: 0.2s;
        }

        .formItem.selected {
            border-color: #2563eb;
            box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.15);
        }

        .formItemTop {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 12px;
            margin-bottom: 10px;
        }

        .formItemLabel {
            font-size: 14px;
            font-weight: 600;
            margin: 0;
        }

        .formItemMeta {
            font-size: 12px;
            color: #6b7280;
            margin-top: 4px;
        }

        .formItemRow {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .itemDeleteButton {
            border: none;
            background: #fee2e2;
            color: #b91c1c;
            border-radius: 8px;
            padding: 8px 10px;
            cursor: pointer;
            font-size: 12px;
            font-weight: 700;
            flex-shrink: 0;
        }

        .configPlaceholder {
            min-height: 200px;
            border: 2px dashed #d1d5db;
            border-radius: 14px;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #6b7280;
            background: #fafafa;
            text-align: center;
            padding: 16px;
        }

        .configPanel {
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        .fieldGroup {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .fieldLabel {
            font-size: 13px;
            font-weight: 700;
            color: #374151;
        }

        .textInput, .selectInput {
            width: 100%;
            height: 40px;
            border: 1px solid #d1d5db;
            border-radius: 10px;
            padding: 0 12px;
            outline: none;
            background: white;
        }

        .checkboxLine {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .optionsHeader {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
        }

        .optionsList {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .optionRow {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .optionRow .textInput {
            flex: 1;
        }

        .smallDangerButton {
            border: none;
            background: #fee2e2;
            color: #b91c1c;
            border-radius: 8px;
            padding: 8px 10px;
            cursor: pointer;
            font-size: 12px;
            font-weight: 700;
        }

        .helperText {
            font-size: 12px;
            color: #6b7280;
        }

        .starsPreview {
            display: flex;
            gap: 8px;
            align-items: center;
            flex-wrap: wrap;
        }

        .starPreviewItem {
            font-size: 28px;
            color: #f59e0b;
            line-height: 1;
        }
    `

    return (
        <>
            <style>{style}</style>

            <div className='FormBuildContainer'>
                <div className='formInputs'>
                    <h2 className='sectionTitle'>Tipos de input</h2>

                    {templatesDoSistema.map((input) => (
                        <div
                            key={input.idTipo}
                            className='inputCard'
                            draggable
                            onDragStart={(e) => handleDragStartTemplate(e, input)}
                        >
                            <div className='inputCardTitle'>{input.name}</div>
                        </div>
                    ))}
                </div>

                <div className='formBody'>
                    <div className='topFormInfo'>
                        <label className='fieldLabel'>Título do formulário</label>
                        <input
                            className='textInput'
                            value={formTitle}
                            onChange={(e) => setFormTitle(e.target.value)}
                            placeholder='Digite o título do formulário'
                        />
                    </div>

                    <div className='formHeader'>
                        <h2 className='sectionTitle'>Formulário</h2>

                        <div className='formActions'>
                            <button
                                type='button'
                                className='btn btnPrimary'
                                onClick={exportarJsonFormulario}
                            >
                                Exportar JSON
                            </button>

                            <button
                                type='button'
                                className='btn btnDanger'
                                onClick={handleLimparFormulario}
                                disabled={formInputs.length === 0}
                            >
                                Limpar formulário
                            </button>
                        </div>
                    </div>

                    <div
                        className='dropZone'
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={handleDropNoCentro}
                    >
                        {formInputs.length === 0 && (
                            <div className='emptyText'>
                                Arraste os componentes da esquerda para cá
                            </div>
                        )}

                        {formInputs.map((input) => (
                            <div
                                key={input.id}
                                className={`formItem ${selectedInputId === input.id ? 'selected' : ''}`}
                                draggable
                                onClick={() => setSelectedInputId(input.id)}
                                onDragStart={() => handleDragStartFormItem(input.id)}
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={() => handleDropOnItem(input.id)}
                                onDragEnd={handleDragEnd}
                            >
                                <div className='formItemTop'>
                                    <div>
                                        <p className='formItemLabel'>{input.label}</p>
                                        <div className='formItemMeta'>{input.name}</div>
                                    </div>

                                    <button
                                        type='button'
                                        className='itemDeleteButton'
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleRemoverInput(input.id)
                                        }}
                                    >
                                        Excluir
                                    </button>
                                </div>

                                <div className='formItemRow'>
                                    {renderInputByType(input)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className='formConfigs'>
                    <h2 className='sectionTitle'>Configurações</h2>

                    {!selectedInput ? (
                        <div className='configPlaceholder'>
                            Selecione um componente do formulário para editar
                        </div>
                    ) : (
                        <div className='configPanel'>
                            <div className='fieldGroup'>
                                <label className='fieldLabel'>Label da pergunta</label>
                                <input
                                    className='textInput'
                                    value={selectedInput.label}
                                    onChange={(e) =>
                                        atualizarInput(selectedInput.id, { label: e.target.value })
                                    }
                                />
                            </div>

                            <div className='fieldGroup'>
                                <label className='checkboxLine'>
                                    <input
                                        type='checkbox'
                                        checked={!!selectedInput.configs.required}
                                        onChange={(e) =>
                                            atualizarConfigs(selectedInput.id, {
                                                required: e.target.checked
                                            })
                                        }
                                    />
                                    <span className='fieldLabel'>Campo obrigatório</span>
                                </label>
                            </div>

                            {selectedInput.tipo === TiposDeInput.TEXT && (
                                <div className='fieldGroup'>
                                    <label className='fieldLabel'>Placeholder</label>
                                    <input
                                        className='textInput'
                                        value={selectedInput.configs.placeHolder ?? ''}
                                        onChange={(e) =>
                                            atualizarConfigs(selectedInput.id, {
                                                placeHolder: e.target.value
                                            })
                                        }
                                    />
                                </div>
                            )}

                            {(selectedInput.tipo === TiposDeInput.RADIO_GROUP ||
                                selectedInput.tipo === TiposDeInput.CHECKBOX_GROUP) && (
                                <>
                                    <div className='fieldGroup'>
                                        <label className='fieldLabel'>Disposição das opções</label>
                                        <select
                                            className='selectInput'
                                            value={selectedInput.configs.direction ?? 'column'}
                                            onChange={(e) =>
                                                atualizarConfigs(selectedInput.id, {
                                                    direction: e.target.value as 'row' | 'column'
                                                })
                                            }
                                        >
                                            <option value='column'>Coluna</option>
                                            <option value='row'>Linha</option>
                                        </select>
                                    </div>

                                    <div className='fieldGroup'>
                                        <div className='optionsHeader'>
                                            <label className='fieldLabel'>Opções</label>
                                            <button
                                                type='button'
                                                className='btn btnPrimary'
                                                onClick={() => adicionarOpcao(selectedInput.id)}
                                            >
                                                Adicionar opção
                                            </button>
                                        </div>

                                        <div className='optionsList'>
                                            {selectedInput.options?.map((option) => (
                                                <div key={option.id} className='optionRow'>
                                                    <input
                                                        className='textInput'
                                                        value={option.label}
                                                        onChange={(e) =>
                                                            atualizarOpcao(
                                                                selectedInput.id,
                                                                option.id,
                                                                e.target.value
                                                            )
                                                        }
                                                    />

                                                    <button
                                                        type='button'
                                                        className='smallDangerButton'
                                                        onClick={() =>
                                                            removerOpcao(selectedInput.id, option.id)
                                                        }
                                                        disabled={
                                                            (selectedInput.options?.length ?? 0) <= 1
                                                        }
                                                    >
                                                        Remover
                                                    </button>
                                                </div>
                                            ))}
                                        </div>

                                        <span className='helperText'>
                                            O valor interno da opção é gerado automaticamente a partir do texto.
                                        </span>
                                    </div>
                                </>
                            )}

                            {selectedInput.tipo === TiposDeInput.RATING_STARS && (
                                <div className='fieldGroup'>
                                    <label className='fieldLabel'>Quantidade de estrelas</label>
                                    <input
                                        className='textInput'
                                        type='number'
                                        min='3'
                                        max='10'
                                        value={selectedInput.configs.maxStars ?? 5}
                                        onChange={(e) => {
                                            const value = Number(e.target.value)

                                            atualizarConfigs(selectedInput.id, {
                                                maxStars: Math.min(10, Math.max(3, value || 5))
                                            })
                                        }}
                                    />
                                    <span className='helperText'>
                                        O padrão mais comum é 5 estrelas.
                                    </span>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default FormularioBuild