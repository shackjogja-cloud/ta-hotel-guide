
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Guide, Gender, AttendanceRecord } from './types';

// --- MOCK DATA ---
const initialGuides: Guide[] = [
  {
    id: '111',
    name: 'Joko Klungkung',
    gender: Gender.LakiLaki,
    birthPlace: 'Pekalongan',
    birthDate: '1990-02-12',
    phone: '081266668888',
    address: 'Jalan Klungkung',
    company: 'Kartika Tour',
    guestNationality: 'Jepang',
    photo: 'https://picsum.photos/seed/joko/200/200',
  },
  {
    id: '222',
    name: 'Luna Semarang',
    gender: Gender.Perempuan,
    birthPlace: 'Semarang',
    birthDate: '1997-03-12',
    phone: '081266667777',
    address: 'Jalan Suka Suka',
    company: 'Puritur',
    guestNationality: 'Korea',
    photo: 'https://picsum.photos/seed/luna/200/200',
  },
    {
    id: '345',
    name: 'Budi Hartono',
    gender: Gender.LakiLaki,
    birthPlace: 'Surabaya',
    birthDate: '1985-08-20',
    phone: '081234567890',
    address: 'Jl. Pahlawan No. 10',
    company: 'Nusantara Tours',
    guestNationality: 'Malaysia',
    photo: 'https://picsum.photos/seed/budi/200/200',
  },
  {
    id: '456',
    name: 'Siti Aminah',
    gender: Gender.Perempuan,
    birthPlace: 'Bandung',
    birthDate: '1992-05-15',
    phone: '087654321098',
    address: 'Jl. Asia Afrika No. 5',
    company: 'Pesona Indonesia Travel',
    guestNationality: 'Singapura',
    photo: 'https://picsum.photos/seed/siti/200/200',
  }
];

// Mock attendance data for the last 3 months
const generateMockAttendance = (): AttendanceRecord[] => {
    const records: AttendanceRecord[] = [];
    const now = new Date();
    for (let i = 0; i < 90; i++) {
        const date = new Date(now);
        date.setDate(now.getDate() - i);
        const dailyCheckins = Math.floor(Math.random() * 3) + 1; // 1 to 3 check-ins per day
        for (let j = 0; j < dailyCheckins; j++) {
            const randomGuide = initialGuides[Math.floor(Math.random() * initialGuides.length)];
            const hour = Math.floor(Math.random() * 4) + 8; // 8 AM to 11 AM
            date.setHours(hour, Math.floor(Math.random() * 60));
            records.push({
                id: `att_${date.getTime()}_${j}`,
                guideId: randomGuide.id,
                guideName: randomGuide.name,
                guidePhone: randomGuide.phone,
                guestNationality: randomGuide.guestNationality,
                checkInTime: date.toISOString(),
            });
        }
    }
    return records.sort((a, b) => new Date(b.checkInTime).getTime() - new Date(a.checkInTime).getTime());
};

const initialAttendance: AttendanceRecord[] = generateMockAttendance();


// --- ICONS (as components) ---
const MaleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C9.79 2 8 3.79 8 6s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 10c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
);

const FemaleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 10c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
);

const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
);

const UserIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
  </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const ChartBarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
    </svg>
);

const ClipboardCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

const LockClosedIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
    </svg>
);

const LogoutIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

const KeyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H5v-2H3v-2H1v-4a6 6 0 017.743-5.743z" />
  </svg>
);


// --- UI COMPONENTS ---
interface StatCardProps {
  title: string;
  count: number;
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, count, icon, color }) => (
  <div className={`flex items-center p-6 rounded-xl shadow-lg text-white ${color}`}>
    <div className="mr-6">{icon}</div>
    <div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-5xl font-bold">{count}</p>
    </div>
  </div>
);


interface GuideFormProps {
  selectedGuide: Guide | null;
  onSave: (guide: Guide) => void;
  onClear: () => void;
  guidesToPrint: Guide[];
}

const GuideForm: React.FC<GuideFormProps> = ({ selectedGuide, onSave, onClear, guidesToPrint }) => {
  const formInitialState: Guide = {
    id: '', name: '', gender: Gender.LakiLaki, birthPlace: '', birthDate: '', phone: '', address: '', company: '', guestNationality: '', photo: undefined
  };

  const [formData, setFormData] = useState<Guide>(formInitialState);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (selectedGuide) {
      setFormData(selectedGuide);
    } else {
      setFormData(formInitialState);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGuide]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData(prev => ({ ...prev, photo: event.target?.result as string }));
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };
  
  const handleClear = () => {
    onClear();
    setFormData(formInitialState);
  }

  const handlePrintPDF = async () => {
    if (typeof (window as any).jspdf === 'undefined') {
        alert("PDF generation library is not loaded. Please try again in a moment.");
        return;
    }
    const { jsPDF } = (window as any).jspdf;
    const doc = new jsPDF();

    if (selectedGuide) {
        // Print details for a single selected guide
        doc.setFontSize(20);
        (doc as any).setFont(undefined, 'bold');
        doc.text('Detail Guide', 105, 20, { align: 'center' });
        
        if (selectedGuide.photo) {
            try {
                let imageDataUrl = selectedGuide.photo;
                // If it's a URL (like from mock data), fetch it and convert to Data URL
                if (imageDataUrl.startsWith('http')) {
                    const response = await fetch(imageDataUrl);
                    const blob = await response.blob();
                    imageDataUrl = await new Promise<string>((resolve, reject) => {
                        const reader = new FileReader();
                        reader.onloadend = () => resolve(reader.result as string);
                        reader.onerror = reject;
                        reader.readAsDataURL(blob);
                    });
                }
                // Now it's guaranteed to be a Data URL, which addImage can handle.
                doc.addImage(imageDataUrl, 'JPEG', 15, 30, 60, 60);
            } catch (e) {
                console.error("Could not add image to PDF: ", e);
                doc.text('[Foto tidak dapat dimuat]', 15, 35);
            }
        }

        const startX = 85;
        let startY = 35;
        const lineSpacing = 9;

        const printLine = (label: string, value: string) => {
            doc.setFontSize(11);
            (doc as any).setFont(undefined, 'bold');
            doc.text(`${label}:`, startX, startY);
            (doc as any).setFont(undefined, 'normal');
            doc.text(value, startX + 45, startY);
            startY += lineSpacing;
        };

        printLine('ID Guide', selectedGuide.id);
        printLine('Nama Lengkap', selectedGuide.name);
        printLine('Jenis Kelamin', selectedGuide.gender);
        printLine('Tempat, Tgl Lahir', `${selectedGuide.birthPlace}, ${new Date(selectedGuide.birthDate).toLocaleDateString('id-ID')}`);
        printLine('No. HP', selectedGuide.phone);
        printLine('Alamat', selectedGuide.address);
        printLine('Perusahaan', selectedGuide.company);
        printLine('Tamu Negara', selectedGuide.guestNationality);
        
        doc.save(`detail_guide_${selectedGuide.name.replace(/\s+/g, '_')}.pdf`);

    } else {
        // Print the table of all guides (existing functionality)
        doc.setFontSize(18);
        doc.text("Database Guide Tirta Ayu", 14, 22);
        doc.setFontSize(11);
        doc.setTextColor(100);
        doc.text(`Tanggal Cetak: ${new Date().toLocaleDateString('id-ID')}`, 14, 29);

        const tableColumn = ["No", "ID Guide", "Nama", "Gender", "Tempat/Tgl Lahir", "No HP", "Perusahaan"];
        const tableRows: any[][] = [];

        guidesToPrint.forEach((guide, index) => {
            const guideData = [
                index + 1,
                guide.id,
                guide.name,
                guide.gender,
                `${guide.birthPlace}, ${new Date(guide.birthDate).toLocaleDateString('id-ID')}`,
                guide.phone,
                guide.company
            ];
            tableRows.push(guideData);
        });

        (doc as any).autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 35,
            theme: 'grid',
            headStyles: { fillColor: [22, 160, 133] },
        });

        doc.save(`database_guide_tirta_ayu_${new Date().toISOString().split('T')[0]}.pdf`);
    }
};

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold text-indigo-800 mb-4">
        {selectedGuide ? 'Edit Detail Guide' : 'Tambah Guide Baru'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="ID Guide" name="id" value={formData.id} onChange={handleChange} required disabled={!!selectedGuide} />
          <InputField label="Nama Guide" name="name" value={formData.name} onChange={handleChange} required />
          <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Kelamin</label>
              <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500">
                  <option value={Gender.LakiLaki}>Laki-Laki</option>
                  <option value={Gender.Perempuan}>Perempuan</option>
              </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <InputField label="Tempat Lahir" name="birthPlace" value={formData.birthPlace} onChange={handleChange} />
            <InputField label="Tgl Lahir" name="birthDate" type="date" value={formData.birthDate} onChange={handleChange} />
          </div>
          <InputField label="No HP" name="phone" value={formData.phone} onChange={handleChange} required />
          <InputField label="Alamat Rumah" name="address" value={formData.address} onChange={handleChange} />
          <InputField label="Perusahaan" name="company" value={formData.company} onChange={handleChange} />
          <InputField label="Tamu Negara" name="guestNationality" value={formData.guestNationality} onChange={handleChange} />
        </div>
        <div className="flex items-center space-x-4">
            <div 
                className="w-24 h-24 bg-gray-200 rounded-md flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => formData.photo && setIsModalOpen(true)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); formData.photo && setIsModalOpen(true); }}}
                role="button"
                tabIndex={formData.photo ? 0 : -1}
                aria-label="View larger ID card photo"
            >
                {formData.photo ? <img src={formData.photo} alt="ID Card preview" className="w-full h-full object-cover"/> : <UserIcon className="w-12 h-12 text-gray-400"/> }
            </div>
            <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Foto ID Card</label>
                 <input type="file" accept="image/*" onChange={handlePhotoChange} className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"/>
            </div>
        </div>
        <div className="flex justify-end space-x-3 pt-4">
          <button type="button" onClick={handleClear} className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition duration-200">
            Clear
          </button>
          <button type="submit" className="px-6 py-2 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition duration-200">
            {selectedGuide ? 'Update' : 'Simpan'}
          </button>
          <button type="button" onClick={handlePrintPDF} className="px-6 py-2 bg-indigo-700 text-white font-semibold rounded-lg hover:bg-indigo-800 transition duration-200">
            Print
          </button>
        </div>
      </form>

      {isModalOpen && formData.photo && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-modal-title"
        >
          <div
            className="relative bg-white p-2 rounded-lg shadow-xl max-w-4xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="photo-modal-title" className="sr-only">ID Card - Large View</h3>
            <img src={formData.photo} alt="ID Card - Large View" className="w-full h-full object-contain max-h-[calc(90vh-1rem)]" />
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-0 right-0 -mt-4 -mr-4 bg-white rounded-full p-2 text-gray-800 hover:bg-gray-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              aria-label="Close"
            >
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


interface InputFieldProps {
  label: string;
  name: string;
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  autoComplete?: string;
  placeholder?: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, name, value, onChange, type = 'text', required = false, disabled = false, autoComplete, placeholder }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      type={type}
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      disabled={disabled}
      autoComplete={autoComplete}
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-100 disabled:text-gray-500"
    />
  </div>
);


interface GuideTableProps {
    guides: Guide[];
    onSelect: (guide: Guide) => void;
    onDelete: (id: string) => void;
}

const GuideTable: React.FC<GuideTableProps> = ({ guides, onSelect, onDelete }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                    <th scope="col" className="px-6 py-3">No</th>
                    <th scope="col" className="px-6 py-3">ID Guide</th>
                    <th scope="col" className="px-6 py-3">Nama Guide</th>
                    <th scope="col" className="px-6 py-3">Jenis Kelamin</th>
                    <th scope="col" className="px-6 py-3">Tempat/Tgl Lahir</th>
                    <th scope="col" className="px-6 py-3">No HP</th>
                    <th scope="col" className="px-6 py-3">Alamat</th>
                    <th scope="col" className="px-6 py-3">Perusahaan</th>
                    <th scope="col" className="px-6 py-3">Tamu Negara</th>
                    <th scope="col" className="px-6 py-3">Actions</th>
                </tr>
            </thead>
            <tbody>
                {guides.map((guide, index) => (
                    <tr key={guide.id} className="bg-white border-b hover:bg-gray-50 cursor-pointer" onClick={() => onSelect(guide)}>
                        <td className="px-6 py-4">{index + 1}</td>
                        <td className="px-6 py-4 font-medium text-gray-900">{guide.id}</td>
                        <td className="px-6 py-4">{guide.name}</td>
                        <td className="px-6 py-4">{guide.gender}</td>
                        <td className="px-6 py-4">{guide.birthPlace}, {new Date(guide.birthDate).toLocaleDateString('id-ID')}</td>
                        <td className="px-6 py-4">{guide.phone}</td>
                        <td className="px-6 py-4">{guide.address}</td>
                        <td className="px-6 py-4">{guide.company}</td>
                        <td className="px-6 py-4">{guide.guestNationality}</td>
                        <td className="px-6 py-4">
                            <button 
                                onClick={(e) => { e.stopPropagation(); if (window.confirm(`Yakin ingin menghapus ${guide.name}?`)) onDelete(guide.id); }}
                                className="font-medium text-red-600 hover:underline"
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        {guides.length === 0 && <p className="text-center text-gray-500 py-8">Data tidak ditemukan.</p>}
    </div>
);


// --- NEW ATTENDANCE COMPONENTS ---

const BarChart: React.FC<{ data: { label: string, value: number }[] }> = ({ data }) => {
    const maxValue = useMemo(() => Math.max(...data.map(d => d.value), 0), [data]);
    const chartHeight = 250; // in px

    return (
        <div className="bg-gray-50 p-4 rounded-lg flex items-end justify-around" style={{ height: `${chartHeight}px` }}>
            {data.map(({ label, value }) => (
                <div key={label} className="flex flex-col items-center w-full">
                    <div className="text-xs text-gray-500 font-medium">{value}</div>
                    <div 
                        className="w-3/4 bg-teal-500 hover:bg-teal-600 transition-all duration-300 rounded-t-md"
                        style={{ height: `${maxValue > 0 ? (value / maxValue) * (chartHeight - 40) : 0}px` }}
                        title={`${label}: ${value} kedatangan`}
                    />
                    <div className="mt-2 text-sm font-semibold text-gray-600">{label}</div>
                </div>
            ))}
        </div>
    );
};

const MonthlyStatsDashboard: React.FC<{ records: AttendanceRecord[] }> = ({ records }) => {
    const monthlyData = useMemo(() => {
        const counts: { [key: string]: number } = {};
        records.forEach(record => {
            const date = new Date(record.checkInTime);
            const monthKey = date.toLocaleString('id-ID', { month: 'short', year: '2-digit' }).replace(' ', "'");
            counts[monthKey] = (counts[monthKey] || 0) + 1;
        });

        const sortedMonths = Object.keys(counts).sort((a, b) => {
            const [monthA, yearA] = a.split("'");
            const [monthB, yearB] = b.split("'");
            const dateA = new Date(`01 ${monthA} 20${yearA}`);
            const dateB = new Date(`01 ${monthB} 20${yearB}`);
            return dateA.getTime() - dateB.getTime();
        }).slice(-6); // show last 6 months

        return sortedMonths.map(month => ({
            label: month,
            value: counts[month]
        }));
    }, [records]);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center">
                <ChartBarIcon className="w-6 h-6 mr-2" />
                Statistik Kedatangan Bulanan
            </h3>
            {monthlyData.length > 0 ? (
                <BarChart data={monthlyData} />
            ) : (
                <p className="text-center text-gray-500 py-10">Belum ada data kedatangan untuk ditampilkan.</p>
            )}
        </div>
    );
};

interface AttendanceHistoryTableProps {
    records: AttendanceRecord[];
    onDelete: (id: string) => void;
}


const AttendanceHistoryTable: React.FC<AttendanceHistoryTableProps> = ({ records, onDelete }) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th scope="col" className="px-6 py-3">No</th>
                        <th scope="col" className="px-6 py-3">ID Guide</th>
                        <th scope="col" className="px-6 py-3">Nama Guide</th>
                        <th scope="col" className="px-6 py-3">No HP Guide</th>
                        <th scope="col" className="px-6 py-3">Waktu Kedatangan</th>
                        <th scope="col" className="px-6 py-3">Tamu Negara</th>
                        <th scope="col" className="px-6 py-3">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {records.map((record, index) => (
                        <tr key={record.id} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4">{index + 1}</td>
                            <td className="px-6 py-4 font-medium text-gray-900">{record.guideId}</td>
                            <td className="px-6 py-4">{record.guideName}</td>
                            <td className="px-6 py-4">{record.guidePhone}</td>
                            <td className="px-6 py-4">{new Date(record.checkInTime).toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })}</td>
                            <td className="px-6 py-4">{record.guestNationality}</td>
                            <td className="px-6 py-4">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (window.confirm(`Yakin ingin menghapus absensi untuk ${record.guideName}?`)) {
                                            onDelete(record.id);
                                        }
                                    }}
                                    className="font-medium text-red-600 hover:underline"
                                    aria-label={`Hapus absensi untuk ${record.guideName}`}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {records.length === 0 && <p className="text-center text-gray-500 py-8">Data tidak ditemukan.</p>}
        </div>
    );
};

interface SearchableGuideInputProps {
    guides: Guide[];
    selectedGuideId: string;
    onSelectGuide: (guideId: string) => void;
}

const SearchableGuideInput: React.FC<SearchableGuideInputProps> = ({ guides, selectedGuideId, onSelectGuide }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const wrapperRef = React.useRef<HTMLDivElement>(null);

    const selectedGuide = useMemo(() => guides.find(g => g.id === selectedGuideId), [guides, selectedGuideId]);

    useEffect(() => {
        setSearchTerm(selectedGuide ? `${selectedGuide.name} (${selectedGuide.id})` : '');
    }, [selectedGuide]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [wrapperRef]);

    const filteredGuides = useMemo(() => {
        if (!searchTerm || (selectedGuide && searchTerm === `${selectedGuide.name} (${selectedGuide.id})`)) {
            return [];
        }
        const lowercasedFilter = searchTerm.toLowerCase();
        return guides.filter(guide =>
            guide.name.toLowerCase().includes(lowercasedFilter) ||
            guide.id.toLowerCase().includes(lowercasedFilter) ||
            guide.phone.toLowerCase().includes(lowercasedFilter)
        );
    }, [guides, searchTerm, selectedGuide]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newSearchTerm = e.target.value;
        setSearchTerm(newSearchTerm);
        if (newSearchTerm === '') {
            onSelectGuide('');
        }
        setIsDropdownOpen(true);
    };

    const handleSelect = (guide: Guide) => {
        onSelectGuide(guide.id);
        setSearchTerm(`${guide.name} (${guide.id})`);
        setIsDropdownOpen(false);
    };

    return (
        <div ref={wrapperRef} className="relative">
            <label htmlFor="guide-search" className="block text-sm font-medium text-gray-700 mb-1">Pilih Guide</label>
            <div className="relative">
                 <input
                    id="guide-search"
                    type="text"
                    value={searchTerm}
                    onChange={handleInputChange}
                    onFocus={() => setIsDropdownOpen(true)}
                    placeholder="Cari ID, Nama, atau No HP..."
                    autoComplete="off"
                    className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 bg-gray-100 text-gray-900"
                    aria-haspopup="listbox"
                    aria-expanded={isDropdownOpen && filteredGuides.length > 0}
                />
                 <SearchIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>

            {isDropdownOpen && filteredGuides.length > 0 && (
                <ul
                  className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto"
                  role="listbox"
                >
                    {filteredGuides.map(guide => (
                        <li
                            key={guide.id}
                            onClick={() => handleSelect(guide)}
                            onMouseDown={(e) => e.preventDefault()}
                            className="px-4 py-2 cursor-pointer hover:bg-indigo-50"
                            role="option"
                            aria-selected={guide.id === selectedGuideId}
                        >
                            <div className="font-semibold text-gray-900">{guide.name} <span className="font-normal text-gray-600">({guide.id})</span></div>
                            <div className="text-sm text-gray-500">{guide.phone}</div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

const CheckInForm: React.FC<{ guides: Guide[], onCheckIn: (guideId: string, guestNationality: string, checkInDateTime: string) => void }> = ({ guides, onCheckIn }) => {
    const getTodayDateString = () => new Date().toISOString().split('T')[0];
    
    const [selectedGuideId, setSelectedGuideId] = useState<string>('');
    const [checkInDate, setCheckInDate] = useState<string>(getTodayDateString());
    const [checkInTime, setCheckInTime] = useState<string>(new Date().toTimeString().slice(0, 5));
    
    const selectedGuideDetails = useMemo(() => guides.find(g => g.id === selectedGuideId), [guides, selectedGuideId]);

    useEffect(() => {
        // Reset date and time to current whenever the selected guide changes.
        setCheckInDate(getTodayDateString());
        setCheckInTime(new Date().toTimeString().slice(0, 5));
    }, [selectedGuideId]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedGuideId || !selectedGuideDetails) {
            alert("Mohon pilih guide terlebih dahulu.");
            return;
        }

        const checkInDateTime = new Date(checkInDate);
        if (checkInTime) {
            const [hours, minutes] = checkInTime.split(':').map(Number);
            checkInDateTime.setHours(hours, minutes, 0, 0);
        }
        
        onCheckIn(selectedGuideId, selectedGuideDetails.guestNationality, checkInDateTime.toISOString());
        setSelectedGuideId(''); // Clear selection after check-in
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center">
                <ClipboardCheckIcon className="w-6 h-6 mr-2" />
                Form Absensi Guide
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <SearchableGuideInput 
                    guides={guides}
                    selectedGuideId={selectedGuideId}
                    onSelectGuide={setSelectedGuideId}
                />

                {selectedGuideDetails && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 border rounded-md bg-gray-50">
                        <InputField label="No ID Card Guide" name="guideId" value={selectedGuideDetails.id} disabled />
                        <InputField label="Nama Guide" name="guideName" value={selectedGuideDetails.name} disabled />
                        <InputField label="No Telp" name="guidePhone" value={selectedGuideDetails.phone} disabled />
                        <InputField label="Tamu Negara" name="guestNationality" value={selectedGuideDetails.guestNationality} disabled />
                         <div className="sm:col-span-2 grid grid-cols-2 gap-4">
                            <InputField
                                label="Tgl Kedatangan"
                                name="checkInDate"
                                type="date"
                                value={checkInDate}
                                onChange={(e) => setCheckInDate(e.target.value)}
                            />
                            <InputField
                                label="Waktu Kedatangan"
                                name="checkInTime"
                                type="time"
                                value={checkInTime}
                                onChange={(e) => setCheckInTime(e.target.value)}
                            />
                        </div>
                    </div>
                )}
                
                <button type="submit" className="w-full px-6 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition duration-200 disabled:bg-gray-400" disabled={!selectedGuideId}>
                    Check In
                </button>
            </form>
        </div>
    );
};

const AttendanceSystem: React.FC<{ guides: Guide[] }> = ({ guides }) => {
    const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(initialAttendance);
    const [searchTerm, setSearchTerm] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const handleCheckIn = useCallback((guideId: string, guestNationality: string, checkInDateTime: string) => {
        const guide = guides.find(g => g.id === guideId);
        if (!guide) return;

        const newRecord: AttendanceRecord = {
            id: `att_${Date.now()}`,
            guideId: guide.id,
            guideName: guide.name,
            guidePhone: guide.phone,
            guestNationality,
            checkInTime: checkInDateTime,
        };

        setAttendanceRecords(prev => [newRecord, ...prev].sort((a, b) => new Date(b.checkInTime).getTime() - new Date(a.checkInTime).getTime()));
    }, [guides]);

    const handleDeleteAttendanceRecord = useCallback((recordId: string) => {
        setAttendanceRecords(prev => prev.filter(record => record.id !== recordId));
    }, []);

    const filteredRecords = useMemo(() => {
        let records = [...attendanceRecords];

        // Text search filter
        if (searchTerm) {
            const lowercasedFilter = searchTerm.toLowerCase();
            records = records.filter(record =>
                record.guideName.toLowerCase().includes(lowercasedFilter) ||
                record.guideId.toLowerCase().includes(lowercasedFilter) ||
                record.guidePhone.toLowerCase().includes(lowercasedFilter)
            );
        }

        // Date range filter
        if (startDate) {
            const start = new Date(startDate);
            start.setHours(0, 0, 0, 0); // Start of the day
            records = records.filter(record => new Date(record.checkInTime) >= start);
        }
        if (endDate) {
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999); // End of the day
            records = records.filter(record => new Date(record.checkInTime) <= end);
        }

        return records;
    }, [attendanceRecords, searchTerm, startDate, endDate]);

    const handlePrintAttendanceReport = () => {
        if (typeof (window as any).jspdf === 'undefined') {
            alert("PDF generation library is not loaded.");
            return;
        }
        if (filteredRecords.length === 0) {
            alert("Tidak ada data untuk dicetak.");
            return;
        }
        
        const { jsPDF } = (window as any).jspdf;
        const doc = new jsPDF();

        // Title
        doc.setFontSize(18);
        doc.text("Laporan Riwayat Absensi Guide", 14, 22);

        // Subtitle with date range, search term, and total
        doc.setFontSize(11);
        doc.setTextColor(100);
        let currentY = 29;

        const dateRange = (startDate && endDate)
            ? `Periode: ${new Date(startDate).toLocaleDateString('id-ID')} - ${new Date(endDate).toLocaleDateString('id-ID')}`
            : "Periode: Semua Riwayat";
        doc.text(dateRange, 14, currentY);
        currentY += 7;

        if (searchTerm) {
            doc.text(`Filter Pencarian: "${searchTerm}"`, 14, currentY);
            currentY += 7;
        }
        
        doc.text(`Total Absensi Ditemukan: ${filteredRecords.length}`, 14, currentY);


        // Create a table with detailed records
        const tableColumn = ["No", "ID Guide", "Nama Guide", "No HP Guide", "Waktu Kedatangan", "Tamu Negara"];
        const tableRows: any[][] = [];
        
        filteredRecords.forEach((record, index) => {
            const rowData = [
                index + 1,
                record.guideId,
                record.guideName,
                record.guidePhone,
                new Date(record.checkInTime).toLocaleString('id-ID', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                }),
                record.guestNationality
            ];
            tableRows.push(rowData);
        });

        (doc as any).autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: currentY + 5,
            theme: 'grid',
            headStyles: { fillColor: [22, 160, 133] },
        });
        
        let fileName = "riwayat_absensi_guide";
        if (startDate && endDate) {
            fileName += `_${startDate}_sampai_${endDate}`;
        } else if (startDate) {
            fileName += `_dari_${startDate}`;
        } else if (endDate) {
            fileName += `_sampai_${endDate}`;
        } else {
            fileName += `_semua_${new Date().toISOString().split('T')[0]}`;
        }
        
        doc.save(`${fileName}.pdf`);
    };

    return (
        <main className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <CheckInForm guides={guides} onCheckIn={handleCheckIn} />
                <MonthlyStatsDashboard records={attendanceRecords} />
            </div>
            
            <section className="bg-white p-6 rounded-xl shadow-lg space-y-4">
                 <h3 className="text-lg font-bold text-indigo-800">Riwayat Absensi</h3>
                <div className="flex flex-wrap items-end gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex-grow min-w-[200px]">
                        <label htmlFor="history-search" className="block text-sm font-medium text-gray-700 mb-1">Cari ID, Nama, atau No HP</label>
                        <div className="relative">
                            <input
                                id="history-search"
                                type="text"
                                placeholder="Ketik untuk mencari..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                            />
                            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        </div>
                    </div>
                     <div className="flex-grow sm:flex-grow-0">
                        <label htmlFor="start-date" className="block text-sm font-medium text-gray-700 mb-1">Dari Tanggal</label>
                        <input
                            id="start-date"
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                    <div className="flex-grow sm:flex-grow-0">
                        <label htmlFor="end-date" className="block text-sm font-medium text-gray-700 mb-1">Sampai Tanggal</label>
                        <input
                            id="end-date"
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                             className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={handlePrintAttendanceReport}
                        className="px-6 py-2 bg-indigo-700 text-white font-semibold rounded-lg hover:bg-indigo-800 transition duration-200 h-[42px] self-end"
                        aria-label="Cetak Laporan Absensi"
                    >
                        Print
                    </button>
                </div>
                <AttendanceHistoryTable 
                    records={filteredRecords} 
                    onDelete={handleDeleteAttendanceRecord}
                />
            </section>
        </main>
    );
};


// --- MAIN APP CONTENT (previously App) ---
interface MainAppProps {
    onLogout: () => void;
    onChangePassword: () => void;
}
const MainApp: React.FC<MainAppProps> = ({ onLogout, onChangePassword }) => {
    const [guides, setGuides] = useState<Guide[]>(initialGuides);
    const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeView, setActiveView] = useState<'database' | 'attendance'>('database');

    const maleCount = useMemo(() => guides.filter(g => g.gender === Gender.LakiLaki).length, [guides]);
    const femaleCount = useMemo(() => guides.filter(g => g.gender === Gender.Perempuan).length, [guides]);
    
    const filteredGuides = useMemo(() => {
        if (!searchTerm) return guides;
        return guides.filter(guide => 
            Object.values(guide).some(value => 
                String(value).toLowerCase().includes(searchTerm.toLowerCase())
            )
        );
    }, [guides, searchTerm]);

    const handleSelectGuide = useCallback((guide: Guide) => {
        setSelectedGuide(guide);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    const handleClearSelection = useCallback(() => {
        setSelectedGuide(null);
    }, []);

    const handleSaveGuide = useCallback((guideToSave: Guide) => {
        if (!guideToSave.id.trim()) {
            alert("ID Guide wajib diisi.");
            return;
        }

        const isUpdating = !!selectedGuide;

        if (!isUpdating) {
            // This is a new guide, check for duplicate ID
            const idExists = guides.some(g => g.id === guideToSave.id);
            if (idExists) {
                alert(`ID Guide "${guideToSave.id}" sudah terdaftar. Mohon gunakan ID lain.`);
                return;
            }
        }

        setGuides(prevGuides => {
            if (isUpdating) {
                // Update existing guide
                return prevGuides.map(g => g.id === guideToSave.id ? guideToSave : g);
            } else {
                // Add new guide
                return [...prevGuides, guideToSave];
            }
        });

        handleClearSelection();
    }, [guides, selectedGuide, handleClearSelection]);

    const handleDeleteGuide = useCallback((id: string) => {
        setGuides(prev => prev.filter(g => g.id !== id));
        if (selectedGuide?.id === id) {
            handleClearSelection();
        }
    }, [selectedGuide, handleClearSelection]);
    
    const NavButton: React.FC<{ view: 'database' | 'attendance', children: React.ReactNode }> = ({ view, children }) => (
        <button
            onClick={() => setActiveView(view)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                activeView === view
                    ? 'bg-indigo-700 text-white shadow'
                    : 'text-gray-600 hover:bg-indigo-100 hover:text-indigo-800'
            }`}
        >
            {children}
        </button>
    );

    return (
        <div className="min-h-screen bg-slate-100 p-4 sm:p-6 md:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                <header className="bg-white p-4 rounded-xl shadow-lg flex flex-col sm:flex-row justify-between items-center gap-4">
                    <h1 className="text-xl sm:text-2xl font-bold text-indigo-900 text-center sm:text-left">DATABASE GUIDE TIRTA AYU</h1>
                    <div className="flex items-center gap-4">
                        <nav className="flex items-center gap-2 p-1 bg-gray-100 rounded-lg">
                            <NavButton view="database">Database Guide</NavButton>
                            <NavButton view="attendance">Absensi Guide</NavButton>
                        </nav>
                         <div className="flex items-center gap-2">
                            <button
                                onClick={onChangePassword}
                                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-200 hover:text-gray-800 transition"
                                aria-label="Ganti Kata Sandi"
                            >
                                <KeyIcon className="w-5 h-5" />
                                <span>Ganti Password</span>
                            </button>
                            <button
                                onClick={onLogout}
                                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-200 hover:text-red-600 transition"
                                aria-label="Keluar"
                            >
                                <LogoutIcon className="w-5 h-5" />
                                <span>Keluar</span>
                            </button>
                        </div>
                    </div>
                </header>

                {activeView === 'database' && (
                    <>
                        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-1 space-y-6">
                                <h2 className="text-xl font-bold text-gray-700">Total Guide Sesuai Gender</h2>
                                <StatCard title="Laki-Laki" count={maleCount} color="bg-cyan-500" icon={<MaleIcon className="w-16 h-16 opacity-75"/>} />
                                <StatCard title="Perempuan" count={femaleCount} color="bg-purple-600" icon={<FemaleIcon className="w-16 h-16 opacity-75"/>} />
                            </div>

                            <div className="lg:col-span-2">
                                <GuideForm 
                                    selectedGuide={selectedGuide} 
                                    onSave={handleSaveGuide} 
                                    onClear={handleClearSelection} 
                                    guidesToPrint={filteredGuides} 
                                />
                            </div>
                        </main>

                        <section className="bg-white p-6 rounded-xl shadow-lg space-y-4">
                             <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                                <div className="bg-indigo-800 text-white font-bold py-2 px-6 rounded-lg shadow-md">
                                    Jumlah Guide {guides.length}
                                </div>
                                <div className="relative w-full sm:w-72">
                                    <input
                                        type="text"
                                        placeholder="Cari Nama Guide..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                                    />
                                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                           <GuideTable guides={filteredGuides} onSelect={handleSelectGuide} onDelete={handleDeleteGuide} />
                        </section>
                    </>
                )}
                
                {activeView === 'attendance' && <AttendanceSystem guides={guides} />}

            </div>
        </div>
    );
};

// --- NEW LOGIN & AUTH COMPONENTS ---

const LoginScreen: React.FC<{ onLogin: (username: string, password: string) => void, error: string | null }> = ({ onLogin, error }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin(username, password);
    };
    
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-slate-50 to-teal-100 p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 space-y-6">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-indigo-900">DATABASE GUIDE</h1>
                    <p className="text-slate-500">Tirta Ayu Hotel & Restaurant</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
                        <div className="mt-1 relative">
                             <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <UserIcon className="w-5 h-5 text-gray-400" />
                            </span>
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                placeholder="Masukkan username"
                                autoComplete="username"
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                    </div>
                     <div>
                        <label htmlFor="password"className="block text-sm font-medium text-gray-700">Password</label>
                         <div className="mt-1 relative">
                             <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <LockClosedIcon className="w-5 h-5 text-gray-400" />
                            </span>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                                placeholder="Masukkan password"
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                    </div>
                    {error && <p className="text-sm text-red-600 text-center">{error}</p>}
                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

const PasswordChangeModal: React.FC<{ onSave: (current: string, newPass: string) => boolean, onCancel: () => void }> = ({ onSave, onCancel }) => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        if (newPassword.length < 6) {
            setError("Kata sandi baru minimal harus 6 karakter.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Konfirmasi kata sandi baru tidak cocok.");
            return;
        }

        const success = onSave(currentPassword, newPassword);
        if (success) {
            setSuccess("Kata sandi berhasil diubah!");
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
            setTimeout(onCancel, 2000); // Close modal after 2 seconds
        } else {
            setError("Kata sandi saat ini salah.");
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onCancel}>
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md" onClick={e => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-indigo-800 mb-6">Ganti Kata Sandi</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputField label="Kata Sandi Saat Ini" name="currentPassword" type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} required autoComplete="current-password" />
                    <InputField label="Kata Sandi Baru" name="newPassword" type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} required autoComplete="new-password" />
                    <InputField label="Konfirmasi Kata Sandi Baru" name="confirmPassword" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required autoComplete="new-password" />
                    
                    {error && <p className="text-sm text-red-600">{error}</p>}
                    {success && <p className="text-sm text-green-600">{success}</p>}

                    <div className="flex justify-end space-x-3 pt-4">
                        <button type="button" onClick={onCancel} className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition duration-200">
                            Batal
                        </button>
                        <button type="submit" className="px-6 py-2 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition duration-200">
                            Simpan Perubahan
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const App: React.FC = () => {
    // --- AUTHENTICATION STATE ---
    // Session is used for a single browser session. Use localStorage for persistence across sessions.
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(sessionStorage.getItem('isAuthenticated') === 'true');
    const [loginError, setLoginError] = useState<string|null>(null);
    const [showPasswordModal, setShowPasswordModal] = useState(false);

    // --- PASSWORD MANAGEMENT ---
    // This uses a simple Base64 encoding as a placeholder for hashing.
    // In a real app with a backend, a strong hashing algorithm like bcrypt would be used.
    
    // Obfuscated values to make it harder to find in source code.
    const PASSWORD_KEY = useMemo(() => atob('dGlydGFBeXVBRE1JTlBBU1NXT1JE'), []); // Decodes to 'tirtaAyuADMINPASSWORD'
    const DEFAULT_PASSWORD = useMemo(() => atob('dGlydGFheXUyMDI0'), []); // Decodes to 'tirtaayu2024'

    useEffect(() => {
        // Initialize password on first load if it doesn't exist
        if (!localStorage.getItem(PASSWORD_KEY)) {
            localStorage.setItem(PASSWORD_KEY, btoa(DEFAULT_PASSWORD));
        }
    }, [PASSWORD_KEY, DEFAULT_PASSWORD]);

    const verifyPassword = useCallback((password: string) => {
        const storedHash = localStorage.getItem(PASSWORD_KEY);
        // Using btoa as a simple obfuscation method for this client-side only app.
        return storedHash === btoa(password);
    }, [PASSWORD_KEY]);

    const handleLogin = useCallback((username: string, password: string) => {
        if (username.toLowerCase() === 'master' && verifyPassword(password)) {
            setIsAuthenticated(true);
            sessionStorage.setItem('isAuthenticated', 'true');
            setLoginError(null);
        } else {
            setLoginError("Username atau Password yang Anda masukkan salah. Coba lagi.");
        }
    }, [verifyPassword]);

    const handleLogout = () => {
        setIsAuthenticated(false);
        sessionStorage.removeItem('isAuthenticated');
    };

    const handlePasswordChange = useCallback((currentPassword: string, newPassword: string): boolean => {
        if (verifyPassword(currentPassword)) {
            localStorage.setItem(PASSWORD_KEY, btoa(newPassword));
            return true;
        }
        return false;
    }, [PASSWORD_KEY, verifyPassword]);


    if (!isAuthenticated) {
        return <LoginScreen onLogin={handleLogin} error={loginError} />;
    }

    return (
        <>
            <MainApp onLogout={handleLogout} onChangePassword={() => setShowPasswordModal(true)} />
            {showPasswordModal && (
                <PasswordChangeModal 
                    onSave={handlePasswordChange}
                    onCancel={() => setShowPasswordModal(false)} 
                />
            )}
        </>
    );
};


export default App;
