import { useState, useEffect } from 'react';
import type { Pointeuse, TypePointeuse, StatutPointeuse } from '../../../types/pointeuse/pointeuseTypes';
import { Button } from '../common/Button';

interface PointeuseFormProps {
    pointeuse?: Pointeuse | null;
    typesPointeuse: TypePointeuse[];
    statutsPointeuse: StatutPointeuse[];
    onClose: () => void;
    onSuccess: (formData: any) => void;
    saving: boolean;
}

export const PointeuseForm = ({
    pointeuse,
    typesPointeuse,
    statutsPointeuse,
    onClose,
    onSuccess,
    saving
}: PointeuseFormProps) => {

    /* ---------------- STATE ---------------- */
    const [formData, setFormData] = useState({
        nomPointeuse: '',
        ipAdresse: '',
        typePointeuseId: 1,
        mask: '',
        gateway: '',
        servIp: '',
        mac: '',
        sno: '',
        statutId: 1,
        mdpPointeuse: '',
        port: 8080,
        userPointeuse: '',
        formatDate: 0,
    });

    useEffect(() => {
        if (pointeuse) {
            setFormData({
                nomPointeuse: pointeuse.nomPointeuse,
                ipAdresse: pointeuse.ipAdresse,
                typePointeuseId: pointeuse.typePointeuseId,
                mask: pointeuse.mask,
                gateway: pointeuse.gateway,
                servIp: pointeuse.servIp,
                mac: pointeuse.mac,
                sno: pointeuse.sno,
                statutId: pointeuse.statutId,
                mdpPointeuse: pointeuse.mdpPointeuse,
                port: pointeuse.port,
                userPointeuse: pointeuse.userPointeuse,
                formatDate: pointeuse.formatDate,
            });
        }
    }, [pointeuse]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name.includes("Id") || name === "port" || name === "formatDate"
                ? Number(value)
                : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSuccess(formData);
    };

    /* ---------------- INLINE CSS ---------------- */
    const overlayStyle: React.CSSProperties = {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.55)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        zIndex: 9999,
        overflow: "auto"
    };

    const modalContentStyle: React.CSSProperties = {
        background: "#fff",
        borderRadius: "12px",
        width: "90vw",
        maxWidth: "1200px",
        maxHeight: "95vh",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
        overflow: "hidden",
        animation: "modalFade 0.25s ease-out"
    };

    const modalHeaderStyle: React.CSSProperties = {
        padding: "16px 24px",
        borderBottom: "1px solid #e2e8f0",
        background: "#f8fafc",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    };

    const closeButtonStyle: React.CSSProperties = {
        background: "transparent",
        fontSize: "26px",
        border: "none",
        cursor: "pointer",
        padding: "0 6px",
        lineHeight: 1,
        color: "#444"
    };

    const modalFormStyle: React.CSSProperties = {
        padding: "20px 24px",
        display: "flex",
        flexDirection: "column",
        flex: 1,
        overflowY: "auto",
        overflowX: "hidden"
    };

    const gridStyle: React.CSSProperties = {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "16px"
    };

    const formGroupStyle: React.CSSProperties = {
        display: "flex",
        flexDirection: "column"
    };

    const labelStyle: React.CSSProperties = {
        marginBottom: "6px",
        fontSize: "13px",
        fontWeight: 500,
        color: "#374151"
    };

    const inputStyle: React.CSSProperties = {
        padding: "10px 12px",
        height: "40px",
        fontSize: "14px",
        borderRadius: "6px",
        border: "1px solid #d1d5db",
        background: "#fff"
    };

    const selectSpecialStyle: React.CSSProperties = {
        padding: "10px 12px",
        height: "40px",
        fontSize: "14px",
        borderRadius: "6px",
        border: "2px solid #86dafc",
        background: "#e8f5f4",
        color: "#000",
        appearance: "none",
        backgroundImage:
            "url(\"data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000000'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e\")",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 12px center",
        backgroundSize: "16px",
        paddingRight: "40px"
    };

    const modalActionsStyle: React.CSSProperties = {
        display: "flex",
        justifyContent: "flex-end",
        gap: "12px",
        padding: "20px 24px",
        borderTop: "1px solid #e2e8f0",
        background: "#f8fafc"
    };

    /* ---------------- JSX ---------------- */

    return (
        <div style={overlayStyle}>
            <div style={modalContentStyle}>

                {/* HEADER */}
                <div style={modalHeaderStyle}>
                    <h2>{pointeuse ? "Modifier la pointeuse" : "Nouvelle pointeuse"}</h2>
                    <button style={closeButtonStyle} onClick={onClose}>×</button>
                </div>

                {/* FORM */}
                <form style={modalFormStyle} onSubmit={handleSubmit}>
                    <div style={gridStyle}>

                        {/* Les inputs */}
                        {[
                            ["nomPointeuse", "Nom de la pointeuse *", "text", "Pointeuse principale"],
                            ["ipAdresse", "Adresse IP *", "text", "192.168.1.100"],
                            ["mask", "Masque de sous-réseau", "text", "255.255.255.0"],
                            ["gateway", "Passerelle", "text", "192.168.1.1"],
                            ["servIp", "Serveur IP", "text", "192.168.1.10"],
                            ["mac", "Adresse MAC", "text", "00:1A:2B:3C:4D:5E"],
                            ["sno", "Numéro de série", "text", "SN123456789"],
                            ["port", "Port *", "number", "8080"],
                            ["userPointeuse", "Utilisateur", "text", "admin"],
                            ["mdpPointeuse", "Mot de passe", "password", "••••••••"]
                        ].map(([name, label, type, placeholder]) => (
                            <div key={name} style={formGroupStyle}>
                                <label style={labelStyle} htmlFor={name}>{label}</label>
                                <input
                                    style={inputStyle}
                                    id={name}
                                    name={name}
                                    type={type}
                                    value={(formData as any)[name]}
                                    onChange={handleChange}
                                    placeholder={placeholder}
                                    required={label.includes("*")}
                                />
                            </div>
                        ))}

                        {/* SELECT TYPE */}
                        <div style={formGroupStyle}>
                            <label style={labelStyle}>Type de pointeuse *</label>
                            <select
                                style={selectSpecialStyle}
                                name="typePointeuseId"
                                value={formData.typePointeuseId}
                                onChange={handleChange}
                                required
                            >
                                {typesPointeuse.map(t => (
                                    <option key={t.idTypePointeuse} value={t.idTypePointeuse}>
                                        {t.marque} - {t.intitule}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* SELECT STATUT */}
                        <div style={formGroupStyle}>
                            <label style={labelStyle}>Statut *</label>
                            <select
                                style={inputStyle}
                                name="statutId"
                                value={formData.statutId}
                                onChange={handleChange}
                                required
                            >
                                {statutsPointeuse.map(s => (
                                    <option key={s.idStatut} value={s.idStatut}>
                                        {s.libelle}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* SELECT FORMAT DATE */}
                        <div style={formGroupStyle}>
                            <label style={labelStyle}>Format de date</label>
                            <select
                                style={inputStyle}
                                name="formatDate"
                                value={formData.formatDate}
                                onChange={handleChange}
                            >
                                <option value={0}>JJ/MM/AAAA</option>
                                <option value={1}>MM/JJ/AAAA</option>
                            </select>
                        </div>

                    </div>

                    {/* FOOTER ACTIONS */}
                    <div style={modalActionsStyle}>
                        <Button variant="outline" onClick={onClose} disabled={saving}>
                            Annuler
                        </Button>

                        <Button variant="primary" type="submit" disabled={saving} loading={saving}>
                            {saving ? "Enregistrement..." : pointeuse ? "Modifier" : "Créer"}
                        </Button>
                    </div>

                </form>
            </div>
        </div>
    );
};
