import { useState, useEffect } from 'react';
import { Modal } from '../../../components/common/Modal/Modal';
import type { ModalField } from '../../../components/common/Modal/Modal';
import { useTranslation } from '../../../hooks/useTranslation';
import type { JourneeCalendrier } from '../../../types/structure/journeecalendrier/journeeCalendrierTypes';
import '../../../styles/modal.css';

interface CreateJourneeCalendrierModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    loading?: boolean;
    journee?: JourneeCalendrier | null;
}

export const CreateJourneeCalendrierModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    journee
}: CreateJourneeCalendrierModalProps) => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        idJournee: 0,
        code: '',
        jourDebut: '',
        jourFin: '',
        debutNuit: '',
        finNuit: '',
        lm: 0,
        mm: 0,
        mj: 0,
        jv: 0,
        vs: 0,
        sd: 0,
        dl: 0
    });

    // Initialiser le formulaire
    useEffect(() => {
        if (isOpen) {
            if (journee) {
                setFormData({
                    idJournee: journee.idJournee || 0,
                    code: journee.code || '',
                    jourDebut: journee.jourDebut ? journee.jourDebut.substring(0, 5) : '',
                    jourFin: journee.jourFin ? journee.jourFin.substring(0, 5) : '',
                    debutNuit: journee.debutNuit ? journee.debutNuit.substring(0, 5) : '',
                    finNuit: journee.finNuit ? journee.finNuit.substring(0, 5) : '',
                    lm: journee.lm || 0,
                    mm: journee.mm || 0,
                    mj: journee.mj || 0,
                    jv: journee.jv || 0,
                    vs: journee.vs || 0,
                    sd: journee.sd || 0,
                    dl: journee.dl || 0
                });
            } else {
                setFormData({
                    idJournee: 0,
                    code: '',
                    jourDebut: '',
                    jourFin: '',
                    debutNuit: '',
                    finNuit: '',
                    lm: 0,
                    mm: 0,
                    mj: 0,
                    jv: 0,
                    vs: 0,
                    sd: 0,
                    dl: 0
                });
            }
        }
    }, [isOpen, journee]);

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const toggleJour = (field: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: prev[field as keyof typeof prev] === 1 ? 0 : 1
        }));
    };

    // Configuration des champs
    const fields: ModalField[] = [
        {
            name: 'code',
            type: 'text',
            label: 'Nom',
            required: true,
            placeholder: 'Nom de la journée',
            //disabled: !!journee // Lecture seule en édition
        },
        {
            name: 'jourDebut',
            type: 'text', // On utilise text pour pouvoir gérer le format HH:MM
            label: 'Heure début',
            required: true,
            placeholder: 'HH:MM',
            render: (field, value, onChange) => (
                <div className="form-group">
                    <label htmlFor="jourDebut" className="required">
                        Heure début *
                    </label>
                    <input
                        id="jourDebut"
                        type="time"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        required
                        disabled={loading}
                        className="time-input"
                    />
                </div>
            )
        },
        {
            name: 'jourFin',
            type: 'text',
            label: 'Heure fin',
            required: true,
            placeholder: 'HH:MM',
            render: (field, value, onChange) => (
                <div className="form-group">
                    <label htmlFor="jourFin" className="required">
                        Heure fin *
                    </label>
                    <input
                        id="jourFin"
                        type="time"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        required
                        disabled={loading}
                        className="time-input"
                    />
                </div>
            )
        },
        {
            name: 'debutNuit',
            type: 'text',
            label: 'Heure Début Nuit',
            placeholder: 'HH:MM',
            render: (field, value, onChange) => (
                <div className="form-group">
                    <label htmlFor="debutNuit">Heure Début Nuit</label>
                    <input
                        id="debutNuit"
                        type="time"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        disabled={loading}
                        className="time-input"
                    />
                </div>
            )
        },
        {
            name: 'finNuit',
            type: 'text',
            label: 'Heure fin Nuit',
            placeholder: 'HH:MM',
            render: (field, value, onChange) => (
                <div className="form-group">
                    <label htmlFor="finNuit">Heure fin Nuit</label>
                    <input
                        id="finNuit"
                        type="time"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        disabled={loading}
                        className="time-input"
                    />
                </div>
            )
        },
        {
            name: 'joursSemaine',
            type: 'checkbox',
            label: 'Jours de la semaine',
            render: (field, value, onChange) => (
                <div className="journee-form-section" style={{ color: 'black' }}>
                    <h4>Jours de la semaine</h4>
                    <div className="checkbox-grid">
                        {[
                            { field: 'lm', label: 'Lun/Mar' },
                            { field: 'mm', label: 'Mar/Mer' },
                            { field: 'mj', label: 'Mer/Jeu' },
                            { field: 'jv', label: 'Jeu/Ven' },
                            { field: 'vs', label: 'Ven/Sam' },
                            { field: 'sd', label: 'Sam/Dim' },
                            { field: 'dl', label: 'Dim/Lun' }
                        ].map(jour => (
                            <label key={jour.field} className="checkbox-label">
                                <input
                                    type="checkbox"
                                    checked={formData[jour.field as keyof typeof formData] === 1}
                                    onChange={() => toggleJour(jour.field)}
                                    disabled={loading}
                                />
                                <span className="checkmark"></span>
                                {jour.label}
                            </label>
                        ))}
                    </div>
                </div>
            )
        }
    ];

    // Fonction de validation
    const validate = (data: any) => {
        return !!(data.code?.trim() && data.jourDebut && data.jourFin);
    };

    // Préparer les données avant soumission
    const handleSubmit = (data: any) => {
        const formattedData = {
            ...data,
            idJournee: formData.idJournee,
            jourDebut: data.jourDebut ? `${data.jourDebut}:00` : '',
            jourFin: data.jourFin ? `${data.jourFin}:00` : '',
            debutNuit: data.debutNuit ? `${data.debutNuit}:00` : '',
            finNuit: data.finNuit ? `${data.finNuit}:00` : '',
            lm: formData.lm,
            mm: formData.mm,
            mj: formData.mj,
            jv: formData.jv,
            vs: formData.vs,
            sd: formData.sd,
            dl: formData.dl
        };
        onSubmit(formattedData);
    };

    const title = journee ?
        `Modifier la journée calendrier - ${journee.code}` :
        'Nouvelle journée calendrier';

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            onSubmit={handleSubmit}
            loading={loading}
            title={title}
            fields={fields}
            initialData={{
                code: formData.code,
                jourDebut: formData.jourDebut,
                jourFin: formData.jourFin,
                debutNuit: formData.debutNuit,
                finNuit: formData.finNuit
            }}
            validate={validate}
            mode={journee ? 'edit' : 'create'}
        />
    );
};