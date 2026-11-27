// AUTO-GENERATED FROM OFFICIAL EUROPEAN COMMISSION COSING INVENTORY v2 (30,080 ROWS)
// Every COSING Ref No, CAS No, EC No, Function, and Annex Restriction is verbatim EU CosIng data.
import type { ActiveGroup, Ingredient, IrritationLevel } from "@/types/domain";

type RawCosIngTuple = [
  id: string,
  slug: string,
  inciName: string,
  viName: string,
  category: string,
  activeGroup: ActiveGroup,
  irritationLevel: IrritationLevel,
  comedogenicRating: number,
  benefit: string,
  risk: string,
  evidenceSummary: string,
  cosingRef: string,
  restriction: string,
  aliases: string[],
];

const RAW_COSING_TUPLES: RawCosIngTuple[] = [
  [
    "ing-cosing-99267",
    "alpinia-zerumbet-artemisia-princeps-averrhoa-carambola-camellia-sinensis-eriobotrya-japonica-ginkgo-biloba-melissa-officinalis-mentha-piperita-olea-europaea-origanum-majorana-perilla-frutescens-prunus-persica-salvia-officinalis-leaf-extract",
    "(alpinia Zerumbet/Artemisia Princeps/Averrhoa Carambola/Camellia Sinensis/Eriobotrya Japonica/Ginkgo Biloba/Melissa Officinalis/Mentha Piperita/Olea Europaea/Origanum Majorana/Perilla Frutescens/Prunus Persica/Salvia Officinalis) Leaf Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning - Miscellaneous",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Miscellaneous. ((Alpinia Zerumbet/Artemisia Princeps/Averrhoa Carambola/Camellia Sinensis/Eriobotrya Japonica/Ginkgo Biloba/Melissa Officinalis/Mentha Piper).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #99267. Chức năng công bố: Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: (Alpinia Zerumbet/Artemisia Princeps/Averrhoa Carambola/Camellia Sinensis/Eriobotrya Japonica/Ginkgo Biloba/Melissa Officinalis/Mentha Piperita/Olea E.",
    "99267",
    "",
    []
  ],
  [
    "ing-cosing-31466",
    "1-2-6-hexanetriol",
    "1,2,6-Hexanetriol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Solvent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Solvent. (Hexane-1,2,6-triol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #31466 • CAS 106-69-4 • EC 203-424-6. Chức năng công bố: Humectant, Solvent. Mô tả kỹ thuật: Hexane-1,2,6-triol.",
    "31466",
    "",
    [
      "CAS 106-69-4"
    ]
  ],
  [
    "ing-cosing-54169",
    "1-2-butanediol",
    "1,2-Butanediol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54169 • CAS 584-03-2 • EC 209-527-2. Chức năng công bố: Humectant, Skin Conditioning.",
    "54169",
    "",
    [
      "CAS 584-03-2"
    ]
  ],
  [
    "ing-cosing-40731",
    "1-methyl-4-methylvinyl-cyclohexene",
    "1-Methyl-4-Methylvinyl-Cyclohexene",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. ((+/-)-1-Methyl-4-(1-methylvinyl)cyclohexene; trans-1-Methyl-4-(1-methylvinyl)cyclohexene).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/88, III/167, III/168 (EC 1223/2009).",
    "EU CosIng Ref #40731 • CAS 6876-12-6 • EC 229-977-3 • Annex III/88, III/167, III/168. Chức năng công bố: Perfuming. Mô tả kỹ thuật: (+/-)-1-Methyl-4-(1-methylvinyl)cyclohexene; trans-1-Methyl-4-(1-methylvinyl)cyclohexene.",
    "40731",
    "III/88, III/167, III/168",
    [
      "CAS 6876-12-6"
    ]
  ],
  [
    "ing-cosing-54178",
    "1-methylhydantoin-2-imide",
    "1-Methylhydantoin-2-Imide",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (4H-Imidazol-4-one, 2-amino-1,5-Dihydro-1-Methyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54178 • CAS 60-27-5 • EC 200-466-7. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: 4H-Imidazol-4-one, 2-amino-1,5-Dihydro-1-Methyl-.",
    "54178",
    "",
    [
      "CAS 60-27-5"
    ]
  ],
  [
    "ing-cosing-54180",
    "2-3-butanediol",
    "2,3-Butanediol",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Humectant",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Humectant. (2,3-Butylene Glycol).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #54180 • CAS 513-85-9; 5341-95-7; 24347-58-8 • EC 208-173-6; 823-920-1; 246-186-9. Chức năng công bố: Fragrance, Humectant. Mô tả kỹ thuật: 2,3-Butylene Glycol.",
    "54180",
    "",
    [
      "CAS 513-85-9; 5341-95-7; 24347-58-8"
    ]
  ],
  [
    "ing-cosing-54190",
    "2-acetylhydroquinone",
    "2-Acetylhydroquinone",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (Ethanone, 1-(2,5-Dihydroxyphenyl)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54190 • CAS 490-78-8 • EC 207-716-4. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: Ethanone, 1-(2,5-Dihydroxyphenyl)-.",
    "54190",
    "",
    [
      "CAS 490-78-8"
    ]
  ],
  [
    "ing-cosing-95290",
    "2-acrylamido-2-methylpropane-sulfonic-acid",
    "2-Acrylamido-2-Methylpropane Sulfonic Acid",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Not Reported",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Not Reported. (AMPS,tert-Butylacrylamidosulfonic acid,1-Propanesulfonic acid, 2-Methyl-2-[(1-oxo-2-propen-1-yl)amino]-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/33 (EC 1223/2009).",
    "EU CosIng Ref #95290 • CAS 15214-89-8 • EC 239-268-0 • Annex III/33. Chức năng công bố: Not Reported. Mô tả kỹ thuật: AMPS,tert-Butylacrylamidosulfonic acid,1-Propanesulfonic acid, 2-Methyl-2-[(1-oxo-2-propen-1-yl)amino]-.",
    "95290",
    "III/33",
    [
      "CAS 15214-89-8"
    ]
  ],
  [
    "ing-cosing-74075",
    "2-aminobutanol",
    "2-Aminobutanol",
    "Chất điều chỉnh & đệm pH (CosIng) [Cấm EU Annex II]",
    "Buffering",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Buffering. (2-aminobutan-1-ol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #74075 • CAS 96-20-8 • EC 202-488-2 • Annex III/61. Chức năng công bố: Buffering. Mô tả kỹ thuật: 2-aminobutan-1-ol.",
    "74075",
    "III/61",
    [
      "CAS 96-20-8"
    ]
  ],
  [
    "ing-cosing-31492",
    "2-bromo-2-nitropropane-1-3-diol",
    "2-Bromo-2-Nitropropane-1,3-Diol",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (1,3-Propanediol, 2-bromo-2-nitro-).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/21 của EU CosIng.",
    "EU CosIng Ref #31492 • CAS 52-51-7 • EC 200-143-0 • Annex V/21. Chức năng công bố: Preservative. Mô tả kỹ thuật: 1,3-Propanediol, 2-bromo-2-nitro-.",
    "31492",
    "V/21",
    [
      "bronopol",
      "CAS 52-51-7"
    ]
  ],
  [
    "ing-cosing-41310",
    "2-hexylidenecyclopentanone",
    "2-Hexylidenecyclopentanone",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Hexylidenecyclopentanone).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/177 (EC 1223/2009).",
    "EU CosIng Ref #41310 • CAS 17373-89-6 • EC 241-411-7 • Annex III/177. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Hexylidenecyclopentanone.",
    "41310",
    "III/177",
    [
      "CAS 17373-89-6"
    ]
  ],
  [
    "ing-cosing-100236",
    "2-mercaptonicotinoyl-glycine",
    "2-Mercaptonicotinoyl Glycine",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning - Miscellaneous",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Miscellaneous. (2-Mercaptonicotinoyl Glycine is the organic compound that conforms to the formula).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #100236 • CAS 2101538-28-5. Chức năng công bố: Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: 2-Mercaptonicotinoyl Glycine is the organic compound that conforms to the formula.",
    "100236",
    "",
    [
      "CAS 2101538-28-5"
    ]
  ],
  [
    "ing-cosing-31508",
    "2-oleamido-1-3-octadecanediol",
    "2-Oleamido-1,3-Octadecanediol",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (2-(9-(Z)-Octadecenylamido)-1,3-octadecanediol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #31508 • CAS 54422-45-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: 2-(9-(Z)-Octadecenylamido)-1,3-octadecanediol.",
    "31508",
    "",
    [
      "CAS 54422-45-6"
    ]
  ],
  [
    "ing-cosing-85416",
    "3-4-methylenedioxybenzyl-methylsulfone",
    "3,4-Methylenedioxybenzyl Methylsulfone",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85416 • CAS - • EC -. Chức năng công bố: Antioxidant, Bleaching.",
    "85416",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-31514",
    "3-benzylidene-camphor",
    "3-Benzylidene Camphor",
    "Màng lọc chống nắng UV (CosIng) [Cấm EU Annex II]",
    "Uv Absorber",
    "uv_filter",
    "high",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (1,7,7-trimethyl-3-(phenylmethylene)bicyclo[2.2.1]heptan-2-one).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/1379 - Reg (EU) No 1298/2015 (EC 1223/2009).",
    "EU CosIng Ref #31514 • CAS 15087-24-8 • EC 239-139-9 • Annex II/1379 - Reg (EU) No 1298/2015. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: 1,7,7-trimethyl-3-(phenylmethylene)bicyclo[2.2.1]heptan-2-one.",
    "31514",
    "II/1379 - Reg (EU) No 1298/2015",
    [
      "CAS 15087-24-8"
    ]
  ],
  [
    "ing-cosing-41311",
    "3-carene",
    "3-Carene",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (3,7,7-Trimethylbicyclo[4.1.0]hept-3-ene; Isodiprene).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/121 (EC 1223/2009).",
    "EU CosIng Ref #41311 • CAS 13466-78-9 • EC 236-719-3 • Annex III/121. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 3,7,7-Trimethylbicyclo[4.1.0]hept-3-ene; Isodiprene.",
    "41311",
    "III/121",
    [
      "CAS 13466-78-9"
    ]
  ],
  [
    "ing-cosing-87517",
    "3-glyceryl-ascorbate",
    "3-Glyceryl Ascorbate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87517 • CAS - • EC -. Chức năng công bố: Antioxidant, Humectant.",
    "87517",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-96793",
    "3-hydroxybutyric-acid",
    "3-Hydroxybutyric Acid",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Anti-Sebum, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Sebum, Humectant. (3-Hydroxybutyric Acid is the organic compound that conforms to the formula:).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96793 • CAS 625-72-9 • EC 210-909-6 (I). Chức năng công bố: Anti-Sebum, Humectant. Mô tả kỹ thuật: 3-Hydroxybutyric Acid is the organic compound that conforms to the formula:.",
    "96793",
    "",
    [
      "CAS 625-72-9"
    ]
  ],
  [
    "ing-cosing-93358",
    "3-laurylglyceryl-ascorbate",
    "3-Laurylglyceryl Ascorbate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (L-Ascorbic acid, 3-O-[3-(dodecyloxy)-2-hydroxypropyl]-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93358 • CAS 1120360-38-4. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: L-Ascorbic acid, 3-O-[3-(dodecyloxy)-2-hydroxypropyl]-.",
    "93358",
    "",
    [
      "CAS 1120360-38-4"
    ]
  ],
  [
    "ing-cosing-80806",
    "3-methylnon-2-enenitrile",
    "3-Methylnon-2-Enenitrile",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (3-Methyl-2(3)-nonenenitrile; Citgrenile).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/172 (EC 1223/2009).",
    "EU CosIng Ref #80806 • CAS 53153-66-5 • EC 258-398-9 • Annex III/172. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 3-Methyl-2(3)-nonenenitrile; Citgrenile.",
    "80806",
    "III/172",
    [
      "CAS 53153-66-5"
    ]
  ],
  [
    "ing-cosing-92151",
    "4-methoxychalcone",
    "4'-Methoxychalcone",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (Benzylidene(4-methoxyacetophenone),1-(4-Methoxyphenyl)-3-phenylprop-2-en-1-one).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #92151 • CAS 959-23-9 • EC 213-495-5. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: Benzylidene(4-methoxyacetophenone),1-(4-Methoxyphenyl)-3-phenylprop-2-en-1-one.",
    "92151",
    "",
    [
      "CAS 959-23-9"
    ]
  ],
  [
    "ing-cosing-95040",
    "4-furanylethyl-resorcinol",
    "4-Furanylethyl Resorcinol",
    "Chất chống oxy hóa công thức (CosIng) [Cấm EU Annex II]",
    "Antioxidant, Skin Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (1,3-Benzenediol, 4-[2-(2-furanyl)ethyl]-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/22 (EC 1223/2009).",
    "EU CosIng Ref #95040 • CAS 1206193-05-6 • Annex III/22. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: 1,3-Benzenediol, 4-[2-(2-furanyl)ethyl]-.",
    "95040",
    "III/22",
    [
      "CAS 1206193-05-6"
    ]
  ],
  [
    "ing-cosing-31527",
    "4-hydroxybenzoic-acid",
    "4-Hydroxybenzoic Acid",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Fragrance, Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Preservative. (4-hydroxybenzoic acid).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/12 của EU CosIng.",
    "EU CosIng Ref #31527 • CAS 99-96-7 • EC 202-804-9 • Annex V/12. Chức năng công bố: Fragrance, Preservative. Mô tả kỹ thuật: 4-hydroxybenzoic acid.",
    "31527",
    "V/12",
    [
      "CAS 99-96-7"
    ]
  ],
  [
    "ing-cosing-89493",
    "4-isobutylresorcinol",
    "4-Isobutylresorcinol",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (1,3-Benzenediol, 4-(2-methylpropyl)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89493 • CAS 18979-62-9. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 1,3-Benzenediol, 4-(2-methylpropyl)-.",
    "89493",
    "",
    [
      "CAS 18979-62-9"
    ]
  ],
  [
    "ing-cosing-31529",
    "4-methylbenzylidene-camphor",
    "4-Methylbenzylidene Camphor",
    "Màng lọc chống nắng UV (CosIng)",
    "Light Stabilizer, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Uv Absorber. ((.+-.)-1,7,7-trimethyl-3-[(4-methylphenyl)methylene]bicyclo[2.2.1]heptan-2-one).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục VI/18 của EU CosIng.",
    "EU CosIng Ref #31529 • CAS 36861-47-9 / 38102-62-4 • EC 253-242-6 / • Annex VI/18. Chức năng công bố: Light Stabilizer, Uv Absorber. Mô tả kỹ thuật: (.+-.)-1,7,7-trimethyl-3-[(4-methylphenyl)methylene]bicyclo[2.2.1]heptan-2-one.",
    "31529",
    "VI/18",
    [
      "enzacamene",
      "CAS 36861-47-9 / 38102-62-4"
    ]
  ],
  [
    "ing-cosing-54220",
    "4-t-butylcyclohexanol",
    "4-t-Butylcyclohexanol",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Cyclohexanol, 4-(1,1-dimethylethyl)-).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #54220 • CAS 98-52-2/21862-63-5 • EC 202-676-4/-. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Cyclohexanol, 4-(1,1-dimethylethyl)-.",
    "54220",
    "",
    [
      "CAS 98-52-2/21862-63-5"
    ]
  ],
  [
    "ing-cosing-39132",
    "4-tert-butyldihydrocinnamaldehyde",
    "4-Tert-Butyldihydrocinnamaldehyde",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (3-(4-tert-Butylphenyl)propionaldehyde; 4-Methyldec-4-ene 2,6-epoxide; Bourgeonal).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/155 (EC 1223/2009).",
    "EU CosIng Ref #39132 • CAS 18127-01-0 • EC 242-016-2 • Annex III/155. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 3-(4-tert-Butylphenyl)propionaldehyde; 4-Methyldec-4-ene 2,6-epoxide; Bourgeonal.",
    "39132",
    "III/155",
    [
      "CAS 18127-01-0"
    ]
  ],
  [
    "ing-cosing-31538",
    "5-bromo-5-nitro-1-3-dioxane",
    "5-Bromo-5-Nitro-1,3-Dioxane",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (5-bromo-5-nitro-1,3-dioxane).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/20 của EU CosIng.",
    "EU CosIng Ref #31538 • CAS 30007-47-7 • EC 250-001-7 • Annex V/20. Chức năng công bố: Preservative. Mô tả kỹ thuật: 5-bromo-5-nitro-1,3-dioxane.",
    "31538",
    "V/20",
    [
      "CAS 30007-47-7"
    ]
  ],
  [
    "ing-cosing-31542",
    "6-methyl-coumarin",
    "6-Methyl Coumarin",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (6-methylcoumarin).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/46 (EC 1223/2009).",
    "EU CosIng Ref #31542 • CAS 92-48-8 • EC 202-158-8 • Annex III/46. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: 6-methylcoumarin.",
    "31542",
    "III/46",
    [
      "CAS 92-48-8"
    ]
  ],
  [
    "ing-cosing-31546",
    "7-ethylbicyclooxazolidine",
    "7-Ethylbicyclooxazolidine",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (7a-ethyldihydro-1H,3H,5H-oxazolo[3,4-c]oxazole).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/49 của EU CosIng.",
    "EU CosIng Ref #31546 • CAS 7747-35-5 • EC 231-810-4 • Annex V/49. Chức năng công bố: Preservative. Mô tả kỹ thuật: 7a-ethyldihydro-1H,3H,5H-oxazolo[3,4-c]oxazole.",
    "31546",
    "V/49",
    [
      "CAS 7747-35-5"
    ]
  ],
  [
    "ing-cosing-95448",
    "8-hydroxydaidzein",
    "8-Hydroxydaidzein",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (4H­1­Benzopyran­4­one, 7,8­dihydroxy­3­(4­hydroxyphenyl)-,4',7,8-Trihydroxyisoflavone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #95448 • CAS 75187-63-2. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: 4H­1­Benzopyran­4­one, 7,8­dihydroxy­3­(4­hydroxyphenyl)-,4',7,8-Trihydroxyisoflavone.",
    "95448",
    "",
    [
      "CAS 75187-63-2"
    ]
  ],
  [
    "ing-cosing-41319",
    "abies-alba-cone-extract",
    "Abies Alba Cone Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Abies Alba Cone Extract is an extract obtained from the cones of the fir Abies alba, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/103 (EC 1223/2009).",
    "EU CosIng Ref #41319 • CAS 90028-76-5 • EC 289-870-2 • Annex III/103. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Abies Alba Cone Extract is an extract obtained from the cones of the fir Abies alba, Pinaceae.",
    "41319",
    "III/103",
    [
      "CAS 90028-76-5"
    ]
  ],
  [
    "ing-cosing-41320",
    "abies-alba-cone-oil",
    "Abies Alba Cone Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (European Silver Fir Cones Oil; Templin Cones Oil. Abies Alba Cone Oil is an essential oil obtained from the cones of the fir Abies alba, Pin).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/103 (EC 1223/2009).",
    "EU CosIng Ref #41320 • CAS 90028-76-5 • EC 289-870-2 • Annex III/103. Chức năng công bố: Perfuming. Mô tả kỹ thuật: European Silver Fir Cones Oil; Templin Cones Oil. Abies Alba Cone Oil is an essential oil obtained from the cones of the fir Abies alba, Pinaceae. It .",
    "41320",
    "III/103",
    [
      "CAS 90028-76-5"
    ]
  ],
  [
    "ing-cosing-54228",
    "abies-alba-leaf-cera",
    "Abies Alba Leaf Cera",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming, Skin Conditioning",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming, Skin Conditioning. (Abies Alba Leaf Cera is the wax derived from the needles of the fir, Abies alba, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/103 (EC 1223/2009).",
    "EU CosIng Ref #54228 • CAS 90028-76-5 • EC 289-870-2 • Annex III/103. Chức năng công bố: Perfuming, Skin Conditioning. Mô tả kỹ thuật: Abies Alba Leaf Cera is the wax derived from the needles of the fir, Abies alba, Pinaceae.",
    "54228",
    "III/103",
    [
      "CAS 90028-76-5"
    ]
  ],
  [
    "ing-cosing-54229",
    "abies-alba-leaf-oil",
    "Abies Alba Leaf Oil",
    "Tinh dầu thơm thực vật (CosIng) [Cấm EU Annex II]",
    "Fragrance, Perfuming",
    "essential_oil",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Abies Alba Leaf Oil is the volatile oil derived from the needles of the fir, Abies alba, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/103 (EC 1223/2009).",
    "EU CosIng Ref #54229 • CAS 90028-76-5 • EC 289-870-2 • Annex III/103. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Abies Alba Leaf Oil is the volatile oil derived from the needles of the fir, Abies alba, Pinaceae.",
    "54229",
    "III/103",
    [
      "CAS 90028-76-5"
    ]
  ],
  [
    "ing-cosing-92586",
    "abies-alba-leaf-wax",
    "Abies Alba Leaf Wax",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Skin Conditioning, Skin Protecting",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Protecting. (Abies Alba Leaf Wax is a wax obtained from the needles of Abies alba, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/103 (EC 1223/2009).",
    "EU CosIng Ref #92586 • CAS 90028-76-5 • EC 289-870-2 (I) • Annex III/103. Chức năng công bố: Skin Conditioning, Skin Protecting. Mô tả kỹ thuật: Abies Alba Leaf Wax is a wax obtained from the needles of Abies alba, Pinaceae..",
    "92586",
    "III/103",
    [
      "CAS 90028-76-5"
    ]
  ],
  [
    "ing-cosing-41321",
    "abies-alba-needle-extract",
    "Abies Alba Needle Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Abies Alba Needle Extract is an extract obtained from the needles of the fir Abies alba, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/103 (EC 1223/2009).",
    "EU CosIng Ref #41321 • CAS 90028-76-5 • EC 289-870-2 • Annex III/103. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Abies Alba Needle Extract is an extract obtained from the needles of the fir Abies alba, Pinaceae.",
    "41321",
    "III/103",
    [
      "CAS 90028-76-5"
    ]
  ],
  [
    "ing-cosing-41322",
    "abies-alba-needle-oil",
    "Abies Alba Needle Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (European Silver Fir Needles Oil; Templin Needles Oil. Abies Alba needle Oil is an essential oil obtained from the needles of the fir Abies a).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/103 (EC 1223/2009).",
    "EU CosIng Ref #41322 • CAS 90028-76-5 • EC 289-870-2 • Annex III/103. Chức năng công bố: Perfuming. Mô tả kỹ thuật: European Silver Fir Needles Oil; Templin Needles Oil. Abies Alba needle Oil is an essential oil obtained from the needles of the fir Abies alba, Pinac.",
    "41322",
    "III/103",
    [
      "CAS 90028-76-5"
    ]
  ],
  [
    "ing-cosing-94440",
    "abies-alba-wood-extract",
    "Abies Alba Wood Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Abies Alba Wood Extract is the extract of the wood of Abies alba, Pinaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #94440 • CAS 90028-76-5. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Abies Alba Wood Extract is the extract of the wood of Abies alba, Pinaceae..",
    "94440",
    "",
    [
      "CAS 90028-76-5"
    ]
  ],
  [
    "ing-cosing-38993",
    "abies-balsamea-balsam-extract",
    "Abies Balsamea Balsam Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Canadian Balsam; Fir Balsam. Oleoresin obtained by solvent extraction from the exudate of the balsam fir, Balsam Canada, Abies balsamea, Tsu).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/107 (EC 1223/2009).",
    "EU CosIng Ref #38993 • CAS 8007-47-4 • EC 232-362-2 • Annex III/107. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Canadian Balsam; Fir Balsam. Oleoresin obtained by solvent extraction from the exudate of the balsam fir, Balsam Canada, Abies balsamea, Tsuga canadie.",
    "38993",
    "III/107",
    [
      "CAS 8007-47-4"
    ]
  ],
  [
    "ing-cosing-74133",
    "abies-balsamea-extract",
    "Abies Balsamea Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Film Forming, Hair Conditioning",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming, Hair Conditioning. (Abies Balsamea Extract is an extract of the Balsam Canada, Abies balsamea, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/107 (EC 1223/2009).",
    "EU CosIng Ref #74133 • CAS 85085-34-3 • EC 285-364-0 • Annex III/107. Chức năng công bố: Film Forming, Hair Conditioning. Mô tả kỹ thuật: Abies Balsamea Extract is an extract of the Balsam Canada, Abies balsamea, Pinaceae.",
    "74133",
    "III/107",
    [
      "CAS 85085-34-3"
    ]
  ],
  [
    "ing-cosing-41323",
    "abies-balsamea-needle-extract",
    "Abies Balsamea Needle Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Abies Balsamea Needle Extract is an extract obtained from the needles of the fir, Balsam Canada, Abies balsamea, Pinacea).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/107 (EC 1223/2009).",
    "EU CosIng Ref #41323 • CAS 85085-34-3 • EC 285-364-0 • Annex III/107. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Abies Balsamea Needle Extract is an extract obtained from the needles of the fir, Balsam Canada, Abies balsamea, Pinacea.",
    "41323",
    "III/107",
    [
      "CAS 85085-34-3"
    ]
  ],
  [
    "ing-cosing-74134",
    "abies-balsamea-needle-oil",
    "Abies Balsamea Needle Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Canadian Fir Needle Oil. Abies Balsamea Needle Oil is the volatile oil obtained from the needles of the fir, Balsam Canada, Abies balsamea,).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/107 (EC 1223/2009).",
    "EU CosIng Ref #74134 • CAS 85085-34-3 • EC 285-364-0 • Annex III/107. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Canadian Fir Needle Oil. Abies Balsamea Needle Oil is the volatile oil obtained from the needles of the fir, Balsam Canada, Abies balsamea, Pinaceae. .",
    "74134",
    "III/107",
    [
      "CAS 85085-34-3"
    ]
  ],
  [
    "ing-cosing-54230",
    "abies-balsamea-resin",
    "Abies Balsamea Resin",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Film Forming, Fragrance",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming, Fragrance. (Abies Balsamea Resin is an oleoresin obtained from the balsam fir (Balsam Canada), Abies balsamea, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/107 (EC 1223/2009).",
    "EU CosIng Ref #54230 • CAS 8007-47-4 • EC 232-362-2 • Annex III/107. Chức năng công bố: Film Forming, Fragrance. Mô tả kỹ thuật: Abies Balsamea Resin is an oleoresin obtained from the balsam fir (Balsam Canada), Abies balsamea, Pinaceae.",
    "54230",
    "III/107",
    [
      "CAS 8007-47-4"
    ]
  ],
  [
    "ing-cosing-82186",
    "abies-pectinata-leaf-extract",
    "Abies Pectinata Leaf Extract",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Deodorant, Tonic",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Deodorant, Tonic. (Abies Pectinata Leaf Extract is an extract of the needles of the silver fir, Abies pectinata, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/105 (EC 1223/2009).",
    "EU CosIng Ref #82186 • CAS 92128-34-2 • EC 295-728-0 • Annex III/105. Chức năng công bố: Deodorant, Tonic. Mô tả kỹ thuật: Abies Pectinata Leaf Extract is an extract of the needles of the silver fir, Abies pectinata, Pinaceae.",
    "82186",
    "III/105",
    [
      "CAS 92128-34-2"
    ]
  ],
  [
    "ing-cosing-41325",
    "abies-pectinata-needle-extract",
    "Abies Pectinata Needle Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Abies Pectinata Needle Extract is an extract obtained from the bark and needles of the silver fir, Abies pectinata, Pinaceae. Syn. Abies alb).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/105 (EC 1223/2009).",
    "EU CosIng Ref #41325 • CAS 92128-34-2 • EC 295-728-0 • Annex III/105. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Abies Pectinata Needle Extract is an extract obtained from the bark and needles of the silver fir, Abies pectinata, Pinaceae. Syn. Abies alba Miller.",
    "41325",
    "III/105",
    [
      "CAS 92128-34-2"
    ]
  ],
  [
    "ing-cosing-41326",
    "abies-pectinata-needle-oil",
    "Abies Pectinata Needle Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Abies Pectinata Needle Oil is the essential oil obtained from the needles of the fir, Abies pectinata, Pinacea. Syn. Abies alba Miller).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/105 (EC 1223/2009).",
    "EU CosIng Ref #41326 • CAS 92128-34-2 • EC 295-728-0 • Annex III/105. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Abies Pectinata Needle Oil is the essential oil obtained from the needles of the fir, Abies pectinata, Pinacea. Syn. Abies alba Miller.",
    "41326",
    "III/105",
    [
      "CAS 92128-34-2"
    ]
  ],
  [
    "ing-cosing-31549",
    "abies-pectinata-oil",
    "Abies Pectinata Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Tonic",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Tonic. (Abies Pectinata Oil is the volatile oil obtained from the needles of the silver fir, Abies pectinata, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/105 (EC 1223/2009).",
    "EU CosIng Ref #31549 • CAS 92128-34-2 • EC 295-728-0 • Annex III/105. Chức năng công bố: Fragrance, Tonic. Mô tả kỹ thuật: Abies Pectinata Oil is the volatile oil obtained from the needles of the silver fir, Abies pectinata, Pinaceae.",
    "31549",
    "III/105",
    [
      "CAS 92128-34-2"
    ]
  ],
  [
    "ing-cosing-86108",
    "abies-pectinata-wood-oil",
    "Abies Pectinata Wood Oil",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Abies Pectinata Wood Oil is the volatile oil obtained from the wood of Abies pectinata, Pinaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86108 • CAS 92128-34-2 • EC 295-728-0. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Abies Pectinata Wood Oil is the volatile oil obtained from the wood of Abies pectinata, Pinaceae.",
    "86108",
    "",
    [
      "CAS 92128-34-2"
    ]
  ],
  [
    "ing-cosing-41327",
    "abies-sibirica-needle-extract",
    "Abies Sibirica Needle Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Abies Sibirica Needle Extract is an extract obtained from the needles and branches of the fir, Abies sibirica, Pinaceeae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/106 (EC 1223/2009).",
    "EU CosIng Ref #41327 • CAS 91697-89-1 • EC 294-351-9 • Annex III/106. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Abies Sibirica Needle Extract is an extract obtained from the needles and branches of the fir, Abies sibirica, Pinaceeae.",
    "41327",
    "III/106",
    [
      "CAS 91697-89-1"
    ]
  ],
  [
    "ing-cosing-41328",
    "abies-sibirica-needle-oil",
    "Abies Sibirica Needle Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Siberian Fir Needle Oil. Abies Sibirica needle Oil is an essential oil distilled from the needles and branches of the fir, Abies sibirica, P).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/106 (EC 1223/2009).",
    "EU CosIng Ref #41328 • CAS 91697-89-1 • EC 294-351-9 • Annex III/106. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Siberian Fir Needle Oil. Abies Sibirica needle Oil is an essential oil distilled from the needles and branches of the fir, Abies sibirica, Pinaceeae. .",
    "41328",
    "III/106",
    [
      "CAS 91697-89-1"
    ]
  ],
  [
    "ing-cosing-31550",
    "abies-sibirica-oil",
    "Abies Sibirica Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Abies Sibirica Oil is the volatile oil distilled from the needles and branches of Abies sibirica, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/106 (EC 1223/2009).",
    "EU CosIng Ref #31550 • CAS 91697-89-1 • EC 294-351-9 • Annex III/106. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Abies Sibirica Oil is the volatile oil distilled from the needles and branches of Abies sibirica, Pinaceae.",
    "31550",
    "III/106",
    [
      "CAS 91697-89-1"
    ]
  ],
  [
    "ing-cosing-86295",
    "acacia-catechu-catechins",
    "Acacia Catechu Catechins",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Acacia Catechu Catechins is a mixture of catechins obtained from the leaves of Acacia catechu, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86295 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Acacia Catechu Catechins is a mixture of catechins obtained from the leaves of Acacia catechu, Fabaceae.",
    "86295",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82765",
    "acacia-catechu-wood-extract",
    "Acacia Catechu Wood Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Acacia Catechu Wood Extract is the extract of the wood of the Black Catechu, Acacia catechu L., Leguminosae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82765 • CAS 8001-76-1 • EC 232-291-7. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Acacia Catechu Wood Extract is the extract of the wood of the Black Catechu, Acacia catechu L., Leguminosae.",
    "82765",
    "",
    [
      "CAS 8001-76-1"
    ]
  ],
  [
    "ing-cosing-54244",
    "acacia-senegal-gum",
    "Acacia Senegal Gum",
    "Hương liệu / Tạo mùi (CosIng)",
    "Film Forming, Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Film Forming, Fragrance. (Acacia Senegal Gum is the dried, gummy exudate of the acacia, Acacia senegal, Leguminosae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #54244 • CAS 9000-01-5 • EC 232-519-5. Chức năng công bố: Film Forming, Fragrance. Mô tả kỹ thuật: Acacia Senegal Gum is the dried, gummy exudate of the acacia, Acacia senegal, Leguminosae.",
    "54244",
    "",
    [
      "CAS 9000-01-5"
    ]
  ],
  [
    "ing-cosing-82844",
    "acacia-seyal-gum",
    "Acacia Seyal Gum",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Acacia Seyal Gum is the dried, gummy exudate obtained from Acacia seyal, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82844 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Acacia Seyal Gum is the dried, gummy exudate obtained from Acacia seyal, Fabaceae.",
    "82844",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82839",
    "acacia-seyal-gum-extract",
    "Acacia Seyal Gum Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Acacia Seyal Gum Extract is the extract of Acacia Seyal Gum, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82839 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Acacia Seyal Gum Extract is the extract of Acacia Seyal Gum, Fabaceae.",
    "82839",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-93965",
    "acacia-victoriae-seed-oil",
    "Acacia Victoriae Seed Oil",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Acacia Victoriae Seed Oil is the oil expressed from the seeds of Acacia victoriae, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93965 • CAS 1542151-07-4. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Acacia Victoriae Seed Oil is the oil expressed from the seeds of Acacia victoriae, Fabaceae..",
    "93965",
    "",
    [
      "CAS 1542151-07-4"
    ]
  ],
  [
    "ing-cosing-88210",
    "acalypha-reptans-callus-culture-extract",
    "Acalypha Reptans Callus Culture Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Acalypha Reptans Callus Culture Extract is the extract of a culture of the callus of Acalypha reptans, Euphorbiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88210 • CAS - • EC -. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Acalypha Reptans Callus Culture Extract is the extract of a culture of the callus of Acalypha reptans, Euphorbiaceae.",
    "88210",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83827",
    "acanthopanax-senticosus-root",
    "Acanthopanax Senticosus Root",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Acanthopanax Senticosus Root is the dried, cut root of the Siberian Ginseng, Acanthopanax senticosus, Araliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83827 • CAS 84696-12-8 • EC 283-632-1. Chức năng công bố: Humectant. Mô tả kỹ thuật: Acanthopanax Senticosus Root is the dried, cut root of the Siberian Ginseng, Acanthopanax senticosus, Araliaceae.",
    "83827",
    "",
    [
      "CAS 84696-12-8"
    ]
  ],
  [
    "ing-cosing-54246",
    "acanthopanax-senticosus-root-extract",
    "Acanthopanax Senticosus Root Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning, Soothing",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Soothing. (Acanthopanax Senticosus Root Extract is an extract of the roots of the Siberian Ginseng, Acanthopanax senticosus, Araliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54246 • CAS 84696-12-8 • EC 283-632-1. Chức năng công bố: Skin Conditioning, Soothing. Mô tả kỹ thuật: Acanthopanax Senticosus Root Extract is an extract of the roots of the Siberian Ginseng, Acanthopanax senticosus, Araliaceae.",
    "54246",
    "",
    [
      "CAS 84696-12-8"
    ]
  ],
  [
    "ing-cosing-84145",
    "acanthopanax-senticosus-root-water",
    "Acanthopanax Senticosus Root Water",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Acanthopanax Senticosus Root Water is the aqueous solution of the steam distillates obtained from of the roots of the Eleuthero/Siberian Gin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84145 • CAS 84696-12-8 • EC 283-632-1. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Acanthopanax Senticosus Root Water is the aqueous solution of the steam distillates obtained from of the roots of the Eleuthero/Siberian Ginseng, Acan.",
    "84145",
    "",
    [
      "CAS 84696-12-8"
    ]
  ],
  [
    "ing-cosing-74145",
    "acetamide-mea",
    "Acetamide MEA",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Hair Conditioning, Humectant",
    "humectant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Humectant. (N-2-hydroxyethylacetamide).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74145 • CAS 142-26-7 • EC 205-530-8. Chức năng công bố: Hair Conditioning, Humectant. Mô tả kỹ thuật: N-2-hydroxyethylacetamide.",
    "74145",
    "",
    [
      "CAS 142-26-7"
    ]
  ],
  [
    "ing-cosing-54250",
    "acetamidocaproic-acid",
    "Acetamidocaproic Acid",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Hexanoic acid, 6-(acetylamino)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54250 • CAS 57-08-9 • EC 200-310-8. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Hexanoic acid, 6-(acetylamino).",
    "54250",
    "",
    [
      "CAS 57-08-9"
    ]
  ],
  [
    "ing-cosing-94862",
    "acetamidoethoxyethanol",
    "Acetamidoethoxyethanol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Acetamide, N-[2-(2-hydroxyethoxy)ethyl]-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #94862 • CAS 118974-46-2. Chức năng công bố: Humectant. Mô tả kỹ thuật: Acetamide, N-[2-(2-hydroxyethoxy)ethyl]-.",
    "94862",
    "",
    [
      "CAS 118974-46-2"
    ]
  ],
  [
    "ing-cosing-99051",
    "acetamino-methylsulfonylbutyroyl-dipeptide-57",
    "Acetamino Methylsulfonylbutyroyl Dipeptide-57",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Skin Conditioning - Emollient, Skin Conditioning - Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Skin Conditioning - Humectant. (Acetamino Methylsulfonylbutyroyl Dipeptide-57 is the organic compound that conforms to the formula:).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #99051 • CAS 2411061-75-9. Chức năng công bố: Skin Conditioning - Emollient, Skin Conditioning - Humectant. Mô tả kỹ thuật: Acetamino Methylsulfonylbutyroyl Dipeptide-57 is the organic compound that conforms to the formula:.",
    "99051",
    "",
    [
      "CAS 2411061-75-9"
    ]
  ],
  [
    "ing-cosing-74149",
    "acetaminosalol",
    "Acetaminosalol",
    "Màng lọc chống nắng UV (CosIng)",
    "Antimicrobial, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Uv Absorber. (4'-Hydroxyacetanilide salicylate; Benzoic acid, 2-hydroxy-, 4-(acetylamino)phenyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74149 • CAS 118-57-0 • EC 204-261-3. Chức năng công bố: Antimicrobial, Uv Absorber. Mô tả kỹ thuật: 4'-Hydroxyacetanilide salicylate; Benzoic acid, 2-hydroxy-, 4-(acetylamino)phenyl ester.",
    "74149",
    "",
    [
      "CAS 118-57-0"
    ]
  ],
  [
    "ing-cosing-91602",
    "acetic-linoleic-palmitic-triglyceride",
    "Acetic/Linoleic/Palmitic Triglyceride",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (9,12-Octadecadienoic acid (9Z,12Z)-, 1-[(acetyloxy)methyl]-2-[(1-oxohexadecyl)oxy]ethyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #91602 • CAS 221139-79-3. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: 9,12-Octadecadienoic acid (9Z,12Z)-, 1-[(acetyloxy)methyl]-2-[(1-oxohexadecyl)oxy]ethyl ester.",
    "91602",
    "",
    [
      "CAS 221139-79-3"
    ]
  ],
  [
    "ing-cosing-86594",
    "acetoxytetramethylbutylphenyl-tetramethylbutylbenzofuranone",
    "Acetoxytetramethylbutylphenyl Tetramethylbutylbenzofuranone",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (2(3H)-Benzofuranone, 3-(2-(acetyloxy)-5-(1,1,3,3-tetramethylbutyl)phenyl)-5-(1,1,3,3-tetramethylbutyl)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86594 • CAS 216698-07-6 • EC 431-770-1. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 2(3H)-Benzofuranone, 3-(2-(acetyloxy)-5-(1,1,3,3-tetramethylbutyl)phenyl)-5-(1,1,3,3-tetramethylbutyl)-.",
    "86594",
    "",
    [
      "CAS 216698-07-6"
    ]
  ],
  [
    "ing-cosing-54253",
    "acetyl-arginine",
    "Acetyl Arginine",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (L- Arginine, N(2)-acetyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54253 • CAS 210545-23-6 • EC 205-846-6. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: L- Arginine, N(2)-acetyl-.",
    "54253",
    "",
    [
      "CAS 210545-23-6"
    ]
  ],
  [
    "ing-cosing-54254",
    "acetyl-benzoyloxy-prasterone",
    "Acetyl Benzoyloxy Prasterone",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (3(beta)-(Acetyloxy)-7(alpha)-(benzyloxy)-androst-5-en-17-one).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54254 • CAS 307976-92-7 • EC -. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: 3(beta)-(Acetyloxy)-7(alpha)-(benzyloxy)-androst-5-en-17-one.",
    "54254",
    "",
    [
      "CAS 307976-92-7"
    ]
  ],
  [
    "ing-cosing-85919",
    "acetyl-cyclodextrin",
    "Acetyl Cyclodextrin",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Film Forming, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Humectant. (Acetyl Cyclodextrin is the product obtained by the acetylation of Cyclodextrin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85919 • CAS - • EC -. Chức năng công bố: Film Forming, Humectant. Mô tả kỹ thuật: Acetyl Cyclodextrin is the product obtained by the acetylation of Cyclodextrin.",
    "85919",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-73979",
    "acetyl-cysteine",
    "Acetyl Cysteine",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Acetylcysteine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #73979 • CAS 616-91-1 • EC 210-498-3. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Acetylcysteine.",
    "73979",
    "",
    [
      "CAS 616-91-1"
    ]
  ],
  [
    "ing-cosing-54130",
    "acetyl-dipeptide-1-cetyl-ester",
    "Acetyl Dipeptide-1 Cetyl Ester",
    "Thành phần điều hòa da (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Tyrosine acetate and arginine, hexadecyl ester, dipeptide).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54130. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Tyrosine acetate and arginine, hexadecyl ester, dipeptide.",
    "54130",
    "",
    []
  ],
  [
    "ing-cosing-98361",
    "acetyl-ethylhexyl-polyhydroxystearate",
    "Acetyl Ethylhexyl Polyhydroxystearate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Octadecanoic acid, 12-hydroxy-, homopolymer, 2-ethylhexyl ester, acetate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #98361 • CAS 2361055-93-6. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Octadecanoic acid, 12-hydroxy-, homopolymer, 2-ethylhexyl ester, acetate.",
    "98361",
    "",
    [
      "CAS 2361055-93-6"
    ]
  ],
  [
    "ing-cosing-94350",
    "acetyl-galactosamine",
    "Acetyl Galactosamine",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (D-Galactose, 2-(acetylamino)-2-deoxy-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #94350 • CAS 1811-31-0 • EC 217-321-9. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: D-Galactose, 2-(acetylamino)-2-deoxy-.",
    "94350",
    "",
    [
      "CAS 1811-31-0"
    ]
  ],
  [
    "ing-cosing-31576",
    "acetyl-glucosamine",
    "Acetyl Glucosamine",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (N-acetyl-.alpha.-D-glucosamine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #31576 • CAS 10036-64-3 • EC 233-115-1. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: N-acetyl-.alpha.-D-glucosamine.",
    "31576",
    "",
    [
      "CAS 10036-64-3"
    ]
  ],
  [
    "ing-cosing-82187",
    "acetyl-heptapeptide-4",
    "Acetyl Heptapeptide-4",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Acetyl Heptapeptide-4 is the reaction product of acetic acid and Heptapeptide-4).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82187 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Acetyl Heptapeptide-4 is the reaction product of acetic acid and Heptapeptide-4.",
    "82187",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-31580",
    "acetyl-hexamethyl-indan",
    "Acetyl Hexamethyl Indan",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (1,1,2,3,3,6-hexamethylindan-5-yl methyl ketone).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/134 (EC 1223/2009).",
    "EU CosIng Ref #31580 • CAS 15323-35-0 • EC 239-360-0 • Annex III/134. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: 1,1,2,3,3,6-hexamethylindan-5-yl methyl ketone.",
    "31580",
    "III/134",
    [
      "CAS 15323-35-0"
    ]
  ],
  [
    "ing-cosing-31581",
    "acetyl-hexamethyl-tetralin",
    "Acetyl Hexamethyl Tetralin",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance. (1-(5,6,7,8-tetrahydro-3,5,5,6,8,8-hexamethyl-2-naphthyl)ethan-1-one).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/182 (EC 1223/2009).",
    "EU CosIng Ref #31581 • CAS 1506-02-1 / 21145-77-7 • EC 216-133-4 / 244-240-6 • Annex III/182. Chức năng công bố: Fragrance. Mô tả kỹ thuật: 1-(5,6,7,8-tetrahydro-3,5,5,6,8,8-hexamethyl-2-naphthyl)ethan-1-one.",
    "31581",
    "III/182",
    [
      "CAS 1506-02-1 / 21145-77-7"
    ]
  ],
  [
    "ing-cosing-84120",
    "acetyl-hexapeptide-22",
    "Acetyl Hexapeptide-22",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Reducing",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Reducing. (Acetyl Hexapeptide-22 is the reaction product of Acetic Acid and Hexapeptide-22).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84120 • CAS - • EC -. Chức năng công bố: Antioxidant, Reducing. Mô tả kỹ thuật: Acetyl Hexapeptide-22 is the reaction product of Acetic Acid and Hexapeptide-22.",
    "84120",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54136",
    "acetyl-histidine",
    "Acetyl Histidine",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (L-Histidine, N-Acetyl-,).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54136 • CAS 2407-02-1 / 39145-52-3 • EC 219-678-6 / -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: L-Histidine, N-Acetyl-,.",
    "54136",
    "",
    [
      "CAS 2407-02-1 / 39145-52-3"
    ]
  ],
  [
    "ing-cosing-54137",
    "acetyl-hydroxyproline",
    "Acetyl Hydroxyproline",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Hair Conditioning, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Humectant. (L-Proline, 1 Acetyl-4-Hydroxy-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54137 • CAS 33996-33-7 • EC 251-780-6. Chức năng công bố: Hair Conditioning, Humectant. Mô tả kỹ thuật: L-Proline, 1 Acetyl-4-Hydroxy-.",
    "54137",
    "",
    [
      "CAS 33996-33-7"
    ]
  ],
  [
    "ing-cosing-83664",
    "acetyl-lactosamine",
    "Acetyl Lactosamine",
    "Thành phần điều hòa da (CosIng)",
    "Antimicrobial, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Bleaching. (N-Acetyllactosamine; D-Glucose, 2-(acetylamino)-2-deoxy-4-O-beta-D-galactopyranosyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83664 • CAS 32181-59-2 • EC -. Chức năng công bố: Antimicrobial, Bleaching. Mô tả kỹ thuật: N-Acetyllactosamine; D-Glucose, 2-(acetylamino)-2-deoxy-4-O-beta-D-galactopyranosyl-.",
    "83664",
    "",
    [
      "CAS 32181-59-2"
    ]
  ],
  [
    "ing-cosing-96887",
    "acetyl-methoxykynurenamine-hcl",
    "Acetyl Methoxykynurenamine Hcl",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Acetyl Methoxykynurenamine HCl is the organic compound that conforms to the formula).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96887 • CAS 1215711-91-3. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Acetyl Methoxykynurenamine HCl is the organic compound that conforms to the formula.",
    "96887",
    "",
    [
      "CAS 1215711-91-3"
    ]
  ],
  [
    "ing-cosing-82188",
    "acetyl-octapeptide-3",
    "Acetyl Octapeptide-3",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Acetyl Octapeptide-3 is the reaction product of acetic acid and Octapeptide-3).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82188 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Acetyl Octapeptide-3 is the reaction product of acetic acid and Octapeptide-3.",
    "82188",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88332",
    "acetyl-oligopeptide-70",
    "Acetyl Oligopeptide-70",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Antioxidant, Chelating",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Chelating. (Acetyl Oligopeptide-70 is the product obtained by the acetylation of Oligopeptide-70).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88332 • CAS - • EC -. Chức năng công bố: Antioxidant, Chelating. Mô tả kỹ thuật: Acetyl Oligopeptide-70 is the product obtained by the acetylation of Oligopeptide-70..",
    "88332",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54142",
    "acetyl-tetrapeptide-5",
    "Acetyl Tetrapeptide-5",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Acetyl Tetrapeptide-5 is product obtained by the acetylation of Tetrapeptide-5).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54142 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Acetyl Tetrapeptide-5 is product obtained by the acetylation of Tetrapeptide-5.",
    "54142",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54143",
    "acetyl-trifluoromethylphenyl-valylglycine",
    "Acetyl Trifluoromethylphenyl Valylglycine",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Glycine, N-Acetyl-N-[3-(trifluoromethyl)phenyl]valyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54143 • CAS 379685-96-8 • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Glycine, N-Acetyl-N-[3-(trifluoromethyl)phenyl]valyl-.",
    "54143",
    "",
    [
      "CAS 379685-96-8"
    ]
  ],
  [
    "ing-cosing-73991",
    "acetyl-trihexyl-citrate",
    "Acetyl Trihexyl Citrate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Chelating",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Chelating. (1,2,3-propanetricarboxylic acid, 2-acetyloxy-, trihexyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #73991 • CAS 24817-92-3 • EC -. Chức năng công bố: Antioxidant, Chelating. Mô tả kỹ thuật: 1,2,3-propanetricarboxylic acid, 2-acetyloxy-, trihexyl ester.",
    "73991",
    "",
    [
      "CAS 24817-92-3"
    ]
  ],
  [
    "ing-cosing-95253",
    "acetyl-zingerone",
    "Acetyl Zingerone",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Antioxidant, Chelating",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Chelating. (2,4-Pentanedione, 3-[(4-hydroxy-3-methoxyphenyl)methyl]).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #95253 • CAS 30881-23-3. Chức năng công bố: Antioxidant, Chelating. Mô tả kỹ thuật: 2,4-Pentanedione, 3-[(4-hydroxy-3-methoxyphenyl)methyl].",
    "95253",
    "",
    [
      "CAS 30881-23-3"
    ]
  ],
  [
    "ing-cosing-73995",
    "acetylated-glycol-stearate",
    "Acetylated Glycol Stearate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Emulsion Stabilising, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Skin Conditioning - Emollient. (2-acetoxyethyl stearate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #73995 • CAS 22613-51-0 • EC 245-122-7. Chức năng công bố: Emulsion Stabilising, Skin Conditioning - Emollient. Mô tả kỹ thuật: 2-acetoxyethyl stearate.",
    "73995",
    "",
    [
      "CAS 22613-51-0"
    ]
  ],
  [
    "ing-cosing-93858",
    "acetylglutaminoyl-farnesylcysteine",
    "Acetylglutaminoyl Farnesylcysteine",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Acetylglutaminoyl Farnesylcysteine is the organic compound that conforms to the formula).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93858 • CAS 1227280-36-5. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Acetylglutaminoyl Farnesylcysteine is the organic compound that conforms to the formula.",
    "93858",
    "",
    [
      "CAS 1227280-36-5"
    ]
  ],
  [
    "ing-cosing-74009",
    "achillea-millefolium-extract",
    "Achillea Millefolium Extract",
    "Hương liệu / Tạo mùi (CosIng)",
    "Anti-Seborrheic, Cleansing",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Cleansing. (Achillea Millefolium Extract is an extract of the leaves and flowers of the yarrow, Achillea millefolium L., Asteraceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74009 • CAS 84082-83-7 • EC 282-030-6. Chức năng công bố: Anti-Seborrheic, Cleansing. Mô tả kỹ thuật: Achillea Millefolium Extract is an extract of the leaves and flowers of the yarrow, Achillea millefolium L., Asteraceae.",
    "74009",
    "",
    [
      "CAS 84082-83-7"
    ]
  ],
  [
    "ing-cosing-82268",
    "achillea-millefolium-flower-extract",
    "Achillea Millefolium Flower Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Achillea Millefolium Flower Extract is an extract obtained from the flowers of the Yarrow, Achillea millefolium L., Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82268 • CAS 84082-83-7 • EC 282-030-6. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Achillea Millefolium Flower Extract is an extract obtained from the flowers of the Yarrow, Achillea millefolium L., Asteraceae.",
    "82268",
    "",
    [
      "CAS 84082-83-7"
    ]
  ],
  [
    "ing-cosing-74010",
    "achillea-millefolium-oil",
    "Achillea Millefolium Oil",
    "Hương liệu / Tạo mùi (CosIng)",
    "Anti-Seborrheic, Cleansing",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Cleansing. (Yarrow oil. Achillea Millefolium Oil is the essential oil obtained from the flowering herb of the Yarrow, Achillea millefolium L., Asteracea).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74010 • CAS 8022-07-9 / 84082-83-7 • EC - / 282-030-6. Chức năng công bố: Anti-Seborrheic, Cleansing. Mô tả kỹ thuật: Yarrow oil. Achillea Millefolium Oil is the essential oil obtained from the flowering herb of the Yarrow, Achillea millefolium L., Asteraceae.",
    "74010",
    "",
    [
      "CAS 8022-07-9 / 84082-83-7"
    ]
  ],
  [
    "ing-cosing-86234",
    "acidophilus-grape-ferment-filtrate",
    "Acidophilus/Grape Ferment Filtrate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Abrasive, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Antioxidant. (Acidophilus/Grape Ferment Filtrate is a filtrate of the product obtained by the fermentation of grapes by the microorganism, Acipophilus).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86234 • CAS - • EC -. Chức năng công bố: Abrasive, Antioxidant. Mô tả kỹ thuật: Acidophilus/Grape Ferment Filtrate is a filtrate of the product obtained by the fermentation of grapes by the microorganism, Acipophilus.",
    "86234",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85618",
    "acorus-calamus-callus-culture-extract",
    "Acorus Calamus Callus Culture Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Acorus Calamus Callus Culture Extract is the extract of a culture of the callus cells of Acorus calamus L., Acoraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85618 • CAS 84775-39-3 • EC 283-869-0. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Acorus Calamus Callus Culture Extract is the extract of a culture of the callus cells of Acorus calamus L., Acoraceae.",
    "85618",
    "",
    [
      "CAS 84775-39-3"
    ]
  ],
  [
    "ing-cosing-95791",
    "acronychia-acidula-fruit-powder",
    "Acronychia Acidula Fruit Powder",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antistatic, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (Acronychia Acidula Fruit Powder is the powder obtained from the dried, ground fruit of Acronychia acidula, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #95791 • CAS 1415551-71-1. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: Acronychia Acidula Fruit Powder is the powder obtained from the dried, ground fruit of Acronychia acidula, Rutaceae..",
    "95791",
    "",
    [
      "CAS 1415551-71-1"
    ]
  ],
  [
    "ing-cosing-95284",
    "acrylamide",
    "Acrylamide",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Not Reported",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Not Reported. (Acrylic amide,Ethylenecarboxamide,2-Propenamide,Vinylamide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/681 (EC 1223/2009).",
    "EU CosIng Ref #95284 • CAS 79-06-1 • EC 201-173-7 • Annex II/681. Chức năng công bố: Not Reported. Mô tả kỹ thuật: Acrylic amide,Ethylenecarboxamide,2-Propenamide,Vinylamide.",
    "95284",
    "II/681",
    [
      "CAS 79-06-1"
    ]
  ],
  [
    "ing-cosing-54257",
    "acrylamide-ammonium-acrylate-copolymer",
    "Acrylamide/Ammonium Acrylate Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng) [Cấm EU Annex II]",
    "Binding, Film Forming",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Binding, Film Forming. (2-Propenoic acid, ammomium salt, polymer with 2-propenamide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #54257 • CAS 26100-47-0 • EC - • Annex III/66. Chức năng công bố: Binding, Film Forming. Mô tả kỹ thuật: 2-Propenoic acid, ammomium salt, polymer with 2-propenamide.",
    "54257",
    "III/66",
    [
      "CAS 26100-47-0"
    ]
  ],
  [
    "ing-cosing-54258",
    "acrylamide-ethalkonium-chloride-acrylate-copolymer",
    "Acrylamide/Ethalkonium Chloride Acrylate Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng) [Cấm EU Annex II]",
    "Film Forming, Hair Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming, Hair Conditioning. (2-Propenamide, polymer with N-(2-benzyldimethylammonioethyl) 2-propenoate chloride).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #54258 • CAS 74153-51-8 • EC - • Annex III/66. Chức năng công bố: Film Forming, Hair Conditioning. Mô tả kỹ thuật: 2-Propenamide, polymer with N-(2-benzyldimethylammonioethyl) 2-propenoate chloride.",
    "54258",
    "III/66",
    [
      "CAS 74153-51-8"
    ]
  ],
  [
    "ing-cosing-99079",
    "acrylamide-isopropylacrylamide-crosspolymer",
    "Acrylamide/Isopropylacrylamide Crosspolymer",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Skin Conditioning - Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Humectant. (2-Propenamide, N,N'-methylenebis-, polymer with N-(1- methylethyl)-2-propenamide and 2-propenamide).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #99079 • CAS 94196-72-2. Chức năng công bố: Skin Conditioning - Humectant. Mô tả kỹ thuật: 2-Propenamide, N,N'-methylenebis-, polymer with N-(1- methylethyl)-2-propenamide and 2-propenamide.",
    "99079",
    "",
    [
      "CAS 94196-72-2"
    ]
  ],
  [
    "ing-cosing-31644",
    "acrylamide-sodium-acrylate-copolymer",
    "Acrylamide/Sodium Acrylate Copolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Antistatic, Film Forming",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antistatic, Film Forming. (2-Propenoic acid, sodium salt, polymer with 2-propenamide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #31644 • CAS 25085-02-3 • EC - • Annex III/66. Chức năng công bố: Antistatic, Film Forming. Mô tả kỹ thuật: 2-Propenoic acid, sodium salt, polymer with 2-propenamide.",
    "31644",
    "III/66",
    [
      "CAS 25085-02-3"
    ]
  ],
  [
    "ing-cosing-54260",
    "acrylamide-sodium-acryloyldimethyltaurate-copolymer",
    "Acrylamide/Sodium Acryloyldimethyltaurate Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng) [Cấm EU Annex II]",
    "Emulsion Stabilising, Viscosity Controlling",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Viscosity Controlling. (2-Methyl-2-[(1-oxo-2-propenyl)amino]-1-propanesulfonic acid monosodium salt polymer with 2-propenamide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #54260 • CAS 38193-60-1 • EC - • Annex III/66. Chức năng công bố: Emulsion Stabilising, Viscosity Controlling. Mô tả kỹ thuật: 2-Methyl-2-[(1-oxo-2-propenyl)amino]-1-propanesulfonic acid monosodium salt polymer with 2-propenamide.",
    "54260",
    "III/66",
    [
      "CAS 38193-60-1"
    ]
  ],
  [
    "ing-cosing-54261",
    "acrylamide-sodium-acryloyldimethyltaurate-acrylic-acid-copolymer",
    "Acrylamide/Sodium Acryloyldimethyltaurate/Acrylic Acid Copolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Film Forming, Hair Fixing",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming, Hair Fixing. (Acrylamide/Sodium Acryloyldimethyltaurate/Acrylic Acid Copolymer is a copolymer of acrylamide, sodium acryloyldimethyltaurate and acrylic ac).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #54261 • CAS - • EC - • Annex III/66. Chức năng công bố: Film Forming, Hair Fixing. Mô tả kỹ thuật: Acrylamide/Sodium Acryloyldimethyltaurate/Acrylic Acid Copolymer is a copolymer of acrylamide, sodium acryloyldimethyltaurate and acrylic acid monomer.",
    "54261",
    "III/66",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-31645",
    "acrylamides-copolymer",
    "Acrylamides Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng) [Cấm EU Annex II]",
    "Antistatic, Film Forming",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antistatic, Film Forming. (2-Propenamide, polymer with 2-butenamide and/or alkylpropenamide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #31645 • Annex III/66. Chức năng công bố: Antistatic, Film Forming. Mô tả kỹ thuật: 2-Propenamide, polymer with 2-butenamide and/or alkylpropenamide.",
    "31645",
    "III/66",
    []
  ],
  [
    "ing-cosing-54263",
    "acrylamidopropyltrimonium-chloride-acrylamide-copolymer",
    "Acrylamidopropyltrimonium Chloride/Acrylamide Copolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Antistatic, Film Forming",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antistatic, Film Forming. (2-Propenamide, polymer with N,N,N-trimethyl-3-(2-propenamido)propanaminium chloride).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #54263 • Annex III/66. Chức năng công bố: Antistatic, Film Forming. Mô tả kỹ thuật: 2-Propenamide, polymer with N,N,N-trimethyl-3-(2-propenamido)propanaminium chloride.",
    "54263",
    "III/66",
    []
  ],
  [
    "ing-cosing-31648",
    "acrylates-copolymer",
    "Acrylates Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Antistatic, Binding",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Binding. (2-propenoic acid, 2-methyl-, polymer with ethyl 2-propenoate and methyl 2-methyl-2-propenoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #31648 • CAS 25133-97-5 / 25035-69-2 / 25212-88-8. Chức năng công bố: Antistatic, Binding. Mô tả kỹ thuật: 2-propenoic acid, 2-methyl-, polymer with ethyl 2-propenoate and methyl 2-methyl-2-propenoate.",
    "31648",
    "",
    []
  ],
  [
    "ing-cosing-31650",
    "acrylates-acrylamide-copolymer",
    "Acrylates/Acrylamide Copolymer",
    "Chất hút ẩm / Giữ ẩm da (CosIng) [Cấm EU Annex II]",
    "Hair Fixing, Moisturising",
    "humectant",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Fixing, Moisturising. (Acrylates/Acrylamide Copolymer is a copolymer of acrylamide and one or more monomers of acrylic acid, methacrylic acid or one of their simpl).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #31650 • Annex III/66. Chức năng công bố: Hair Fixing, Moisturising. Mô tả kỹ thuật: Acrylates/Acrylamide Copolymer is a copolymer of acrylamide and one or more monomers of acrylic acid, methacrylic acid or one of their simple esters..",
    "31650",
    "III/66",
    []
  ],
  [
    "ing-cosing-54266",
    "acrylates-beheneth-25-methacrylate-copolymer",
    "Acrylates/Beheneth-25 Methacrylate Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Viscosity Controlling. (Copolymer formed from the ester of 2-methylpropenoic acid and docosanol, ethoxylated, 25 mol EO (average molar ratio) and one or more monome).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54266. Chức năng công bố: Viscosity Controlling. Mô tả kỹ thuật: Copolymer formed from the ester of 2-methylpropenoic acid and docosanol, ethoxylated, 25 mol EO (average molar ratio) and one or more monomers of acry.",
    "54266",
    "",
    []
  ],
  [
    "ing-cosing-74167",
    "acrylates-dimethicone-copolymer",
    "Acrylates/Dimethicone Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Anticaking, Binding",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anticaking, Binding. (Copolymer of dimethicone acrylate and one or more monomers of acrylic acid, methacrylic acid or one of their simple esters).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74167. Chức năng công bố: Anticaking, Binding. Mô tả kỹ thuật: Copolymer of dimethicone acrylate and one or more monomers of acrylic acid, methacrylic acid or one of their simple esters.",
    "74167",
    "",
    []
  ],
  [
    "ing-cosing-97124",
    "acrylates-vp-crosspolymer",
    "Acrylates/Vp Crosspolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng) [Cấm EU Annex II]",
    "Binding",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Binding. (Acrylates/VP Crosspolymer is a copolymer of N-Vinyl Pyrrolidone and one or more monomers of acrylic acid, methacrylic acid or one of their s).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục N-Vinyl Pyrrolidone: II/1113 and CMR2 III/66 (EC 1223/2009).",
    "EU CosIng Ref #97124 • Annex N-Vinyl Pyrrolidone: II/1113 and CMR2 III/66. Chức năng công bố: Binding. Mô tả kỹ thuật: Acrylates/VP Crosspolymer is a copolymer of N-Vinyl Pyrrolidone and one or more monomers of acrylic acid, methacrylic acid or one of their simple este.",
    "97124",
    "N-Vinyl Pyrrolidone: II/1113 and CMR2 III/66",
    []
  ],
  [
    "ing-cosing-95285",
    "acrylonitrile",
    "Acrylonitrile",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Not Reported",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Not Reported. (Cyanoethylene,2-Propenitrile,Vinyl cyanide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/682 - CMR1B (EC 1223/2009).",
    "EU CosIng Ref #95285 • CAS 107-13-1 • EC 203-466-5 • Annex II/682 - CMR1B. Chức năng công bố: Not Reported. Mô tả kỹ thuật: Cyanoethylene,2-Propenitrile,Vinyl cyanide.",
    "95285",
    "II/682 - CMR1B",
    [
      "CAS 107-13-1"
    ]
  ],
  [
    "ing-cosing-88274",
    "acrylonitrile-methyl-methacrylate-vinylidene-chloride-copolymer",
    "Acrylonitrile/Methyl Methacrylate/Vinylidene Chloride Copolymer",
    "Thành phần điều hòa da (CosIng)",
    "Not Reported",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Not Reported. (Acrylonitrile/Methyl Methacrylate/Vinylidene Chloride Copolymer is a copolymer of acrylonitrile, methyl methacrylate and vinylidene chloride).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88274 • CAS 25214-39-5 • EC -. Chức năng công bố: Not Reported. Mô tả kỹ thuật: Acrylonitrile/Methyl Methacrylate/Vinylidene Chloride Copolymer is a copolymer of acrylonitrile, methyl methacrylate and vinylidene chloride monomers..",
    "88274",
    "",
    [
      "CAS 25214-39-5"
    ]
  ],
  [
    "ing-cosing-83053",
    "actinidia-polygama-leaf-extract",
    "Actinidia Polygama Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Actinidia Polygama Leaf Extract is the extract of the leaves of Actinidia polygama, Actinidiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83053 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Actinidia Polygama Leaf Extract is the extract of the leaves of Actinidia polygama, Actinidiaceae.",
    "83053",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85434",
    "adamantanyl-dihydrocaffeamide",
    "Adamantanyl Dihydrocaffeamide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85434 • CAS - • EC -. Chức năng công bố: Antioxidant, Bleaching.",
    "85434",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82351",
    "adamantanyl-dihydroxybenzamide",
    "Adamantanyl Dihydroxybenzamide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (Adamantanyl Dihydroxybenzamide).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82351 • CAS - • EC -. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: Adamantanyl Dihydroxybenzamide.",
    "82351",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83122",
    "adamantanyl-hydroxybenzamide",
    "Adamantanyl Hydroxybenzamide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83122 • CAS - • EC -. Chức năng công bố: Antioxidant, Bleaching.",
    "83122",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82189",
    "adamantanyl-methylhydroxylterephthalamide",
    "Adamantanyl Methylhydroxylterephthalamide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (N-Tricyclo[3.3.1.1(3,7)]-1-decyl-N'-hydroxybenzene-1,4-dicarboxamide).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82189 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: N-Tricyclo[3.3.1.1(3,7)]-1-decyl-N'-hydroxybenzene-1,4-dicarboxamide.",
    "82189",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82893",
    "adamantanyl-trihydroxybenzamide",
    "Adamantanyl Trihydroxybenzamide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82893 • CAS - • EC -. Chức năng công bố: Antioxidant, Bleaching.",
    "82893",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85256",
    "adamantanylamino-dihydroxypropiophenone",
    "Adamantanylamino Dihydroxypropiophenone",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (3-(3,4-Dihydroxyphenyl)-N-Adamantyl Propanamide).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85256 • CAS - • EC -. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: 3-(3,4-Dihydroxyphenyl)-N-Adamantyl Propanamide.",
    "85256",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-100029",
    "adamantanylcarboxamido-hydroxylbenzamide",
    "Adamantanylcarboxamido Hydroxylbenzamide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Anti-Sebum, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Sebum, Antioxidant. (Adamantanylcarboxamido Hydroxylbenzamide is the organic compound that conforms to the formula:).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #100029 • CAS 847249-61-0. Chức năng công bố: Anti-Sebum, Antioxidant. Mô tả kỹ thuật: Adamantanylcarboxamido Hydroxylbenzamide is the organic compound that conforms to the formula:.",
    "100029",
    "",
    [
      "CAS 847249-61-0"
    ]
  ],
  [
    "ing-cosing-82190",
    "adamantanylcarboxamido-methylhydroxylbenzamide",
    "Adamantanylcarboxamido Methylhydroxylbenzamide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (N-Hydroxy-4-(tricyclo[3.3.1.1(3,7)]-1-decanecarboxamidobenzenecarboxamide).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82190 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: N-Hydroxy-4-(tricyclo[3.3.1.1(3,7)]-1-decanecarboxamidobenzenecarboxamide.",
    "82190",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54409",
    "adansonia-digitata-pulp-extract",
    "Adansonia Digitata Pulp Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Adansonia Digitata Pulp Extract is an extract of the pulp of the Monkey Bread Tree or the Baobab, Adansonia digitata L., Bombacaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54409 • CAS 91745-12-9 • EC 294-680-8. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Adansonia Digitata Pulp Extract is an extract of the pulp of the Monkey Bread Tree or the Baobab, Adansonia digitata L., Bombacaceae.",
    "54409",
    "",
    [
      "CAS 91745-12-9"
    ]
  ],
  [
    "ing-cosing-88219",
    "adenium-obesum-callus-culture-extract",
    "Adenium Obesum Callus Culture Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Adenium Obesum Callus Culture Extract is the extract of a culture of the callus of Adenium obesum, Apocynaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88219 • CAS - • EC -. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Adenium Obesum Callus Culture Extract is the extract of a culture of the callus of Adenium obesum, Apocynaceae.",
    "88219",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82461",
    "aesculus-hippocastanum-extract",
    "Aesculus Hippocastanum Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Astringent",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Aesculus Hippocastanum Extract is the extract of the Horse Chestnut, Aesculus hippocastanum L., Hippocastanaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82461 • CAS 8053-39-2 • EC 232-497-7. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Aesculus Hippocastanum Extract is the extract of the Horse Chestnut, Aesculus hippocastanum L., Hippocastanaceae.",
    "82461",
    "",
    [
      "CAS 8053-39-2"
    ]
  ],
  [
    "ing-cosing-85768",
    "aframomum-angustifolium-leaf-oil",
    "Aframomum Angustifolium Leaf Oil",
    "Tinh dầu thơm thực vật (CosIng)",
    "Antimicrobial, Antioxidant",
    "essential_oil",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Aframomum Angustifolium Leaf Oil is the volatile oil obtained from the leaves of Aframomum angustifolium, Zingiberaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #85768 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Aframomum Angustifolium Leaf Oil is the volatile oil obtained from the leaves of Aframomum angustifolium, Zingiberaceae.",
    "85768",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82704",
    "agastache-rugosa-extract",
    "Agastache Rugosa Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Agastache Rugosa Extract is the extract of the whole plant of the Korean-Mint, Agastachye rugosa, Lamiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82704 • CAS 91770-93-3 • EC 294-881-0. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Agastache Rugosa Extract is the extract of the whole plant of the Korean-Mint, Agastachye rugosa, Lamiaceae.",
    "82704",
    "",
    [
      "CAS 91770-93-3"
    ]
  ],
  [
    "ing-cosing-54442",
    "agrimonia-eupatoria-root-extract",
    "Agrimonia Eupatoria Root Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Astringent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Agrimonia Eupatoria Root Extract is an extract of the roots of the Agrimony, Agrimonia eupatoria L., Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54442 • CAS 84775-40-6 • EC 283-870-6. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Agrimonia Eupatoria Root Extract is an extract of the roots of the Agrimony, Agrimonia eupatoria L., Rosaceae.",
    "54442",
    "",
    [
      "CAS 84775-40-6"
    ]
  ],
  [
    "ing-cosing-83101",
    "ajuga-reptans-cell-culture-extract",
    "Ajuga Reptans Cell Culture Extract",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (Ajuga Reptans Cell Culture Extract is the extract of a plant cell culture suspension of the Bugle, Ajuga reptans L., Lamiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83101 • CAS 90320-26-6 • EC 291-050-4. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: Ajuga Reptans Cell Culture Extract is the extract of a plant cell culture suspension of the Bugle, Ajuga reptans L., Lamiaceae.",
    "83101",
    "",
    [
      "CAS 90320-26-6"
    ]
  ],
  [
    "ing-cosing-83100",
    "ajuga-reptans-leaf-extract",
    "Ajuga Reptans Leaf Extract",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Anti-Sebum, Antimicrobial",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Sebum, Antimicrobial. (Ajuga Reptans Leaf Extract is the extract of the leaves of the Bugle, Ajuga reptans L., Lamiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83100 • CAS 90320-26-6 • EC 291-050-4. Chức năng công bố: Anti-Sebum, Antimicrobial. Mô tả kỹ thuật: Ajuga Reptans Leaf Extract is the extract of the leaves of the Bugle, Ajuga reptans L., Lamiaceae.",
    "83100",
    "",
    [
      "CAS 90320-26-6"
    ]
  ],
  [
    "ing-cosing-54447",
    "akebia-quinata-stem-extract",
    "Akebia Quinata Stem Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Akebia Quinata Stem Extract is an extract of the stem of Akebia quinata, Lardizabalaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54447 • CAS - • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Akebia Quinata Stem Extract is an extract of the stem of Akebia quinata, Lardizabalaceae.",
    "54447",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-31395",
    "alanine",
    "Alanine",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antistatic, Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antistatic, Fragrance. (Alanine).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #31395 • CAS 302-72-7 / 56-41-7 • EC 206-126-4 / 200-273-8. Chức năng công bố: Antistatic, Fragrance. Mô tả kỹ thuật: Alanine.",
    "31395",
    "",
    [
      "CAS 302-72-7 / 56-41-7"
    ]
  ],
  [
    "ing-cosing-54278",
    "alanyl-glutamine",
    "Alanyl Glutamine",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (L-Alanyl L-glutamine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54278 • CAS 39537-23-0 • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: L-Alanyl L-glutamine.",
    "54278",
    "",
    [
      "CAS 39537-23-0"
    ]
  ],
  [
    "ing-cosing-54285",
    "alchemilla-vulgaris-leaf-extract",
    "Alchemilla Vulgaris Leaf Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Astringent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Alchemilla Vulgaris Leaf Extract is an extract of the leaves of the Lady's Mantle, Alchemilla vulgaris L., Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54285 • CAS 84695-94-3 • EC 283-614-3. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Alchemilla Vulgaris Leaf Extract is an extract of the leaves of the Lady's Mantle, Alchemilla vulgaris L., Rosaceae.",
    "54285",
    "",
    [
      "CAS 84695-94-3"
    ]
  ],
  [
    "ing-cosing-88273",
    "algae-exopolysaccharides",
    "Algae Exopolysaccharides",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Film Forming, Skin Conditioning - Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Skin Conditioning - Humectant. (Algae Exopolysaccharides (Retired) are exopolysaccharides released by the fermentation of various species of microalgae of the divisions, Rh).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88273 • CAS - • EC -. Chức năng công bố: Film Forming, Skin Conditioning - Humectant. Mô tả kỹ thuật: Algae Exopolysaccharides (Retired) are exopolysaccharides released by the fermentation of various species of microalgae of the divisions, Rhodophyta a.",
    "88273",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54290",
    "algae-extract",
    "Algae Extract",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Humectant",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Humectant. (Algae Extract (Retired) is the extract of various species of Algae. The INCI Name, Algae Extract, originally published in 1979, was designat).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #54290 • CAS 92128-82-0 / 68917-51-1 • EC 295-780-4 / -. Chức năng công bố: Fragrance, Humectant. Mô tả kỹ thuật: Algae Extract (Retired) is the extract of various species of Algae. The INCI Name, Algae Extract, originally published in 1979, was designated with a .",
    "54290",
    "",
    [
      "CAS 92128-82-0 / 68917-51-1"
    ]
  ],
  [
    "ing-cosing-74179",
    "algin",
    "Algin",
    "Hương liệu / Tạo mùi (CosIng)",
    "Binding, Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Binding, Fragrance. (Alginic acid, sodium salt).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74179 • CAS 9005-38-3 / 57606-04-9. Chức năng công bố: Binding, Fragrance. Mô tả kỹ thuật: Alginic acid, sodium salt.",
    "74179",
    "",
    [
      "sodium alginate",
      "CAS 9005-38-3 / 57606-04-9"
    ]
  ],
  [
    "ing-cosing-74183",
    "allantoin-acetyl-methionine",
    "Allantoin Acetyl Methionine",
    "Hoạt chất làm dịu da (CosIng)",
    "Antistatic, Skin Conditioning",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Skin Conditioning. (N-acetyl-DL-methionine, compound with (2,5-dioxo-4-imidazolidine)urea (1:1)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74183 • CAS 4207-40-3 • EC 224-126-2. Chức năng công bố: Antistatic, Skin Conditioning. Mô tả kỹ thuật: N-acetyl-DL-methionine, compound with (2,5-dioxo-4-imidazolidine)urea (1:1).",
    "74183",
    "",
    [
      "CAS 4207-40-3"
    ]
  ],
  [
    "ing-cosing-74184",
    "allantoin-ascorbate",
    "Allantoin Ascorbate",
    "Hoạt chất làm dịu da (CosIng)",
    "Antioxidant, Skin Conditioning",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. ((2,5-Dioxoimidazolidin-4-yl)urea L-ascorbate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74184 • CAS 57448-83-6 • EC 260-739-1. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: (2,5-Dioxoimidazolidin-4-yl)urea L-ascorbate.",
    "74184",
    "",
    [
      "CAS 57448-83-6"
    ]
  ],
  [
    "ing-cosing-74185",
    "allantoin-biotin",
    "Allantoin Biotin",
    "Hoạt chất làm dịu da (CosIng)",
    "Anti-Sebum, Skin Conditioning",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Sebum, Skin Conditioning. (Urea, (2,5-dioxo-4-imidazolydinyl)-, compound with 2H-thieno[3,4-d]imidazole-4-pentanoic acid, hexahydro-2-oxo-, [3as-(3aalpha,4b,6aalpha)]-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74185 • CAS 4492-73-3 • EC -. Chức năng công bố: Anti-Sebum, Skin Conditioning. Mô tả kỹ thuật: Urea, (2,5-dioxo-4-imidazolydinyl)-, compound with 2H-thieno[3,4-d]imidazole-4-pentanoic acid, hexahydro-2-oxo-, [3as-(3aalpha,4b,6aalpha)]-.",
    "74185",
    "",
    [
      "CAS 4492-73-3"
    ]
  ],
  [
    "ing-cosing-74186",
    "allantoin-calcium-pantothenate",
    "Allantoin Calcium Pantothenate",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning, Skin Protecting",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Protecting. (.beta.-Alanine, N-(2,4-dihydroxy-3,3-dimethyl-1-oxobutyl)-, calcium salt (2:1), (R)-, compound with 2,5-dioxo-4-imidazolydinyl urea).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74186 • CAS 4207-41-4 • EC -. Chức năng công bố: Skin Conditioning, Skin Protecting. Mô tả kỹ thuật: .beta.-Alanine, N-(2,4-dihydroxy-3,3-dimethyl-1-oxobutyl)-, calcium salt (2:1), (R)-, compound with 2,5-dioxo-4-imidazolydinyl urea.",
    "74186",
    "",
    [
      "CAS 4207-41-4"
    ]
  ],
  [
    "ing-cosing-74187",
    "allantoin-galacturonic-acid",
    "Allantoin Galacturonic Acid",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning, Skin Protecting",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Protecting. (Urea, (2,5-dioxo-4-imidazolydinyl)-, compound with galacturonic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74187 • CAS 5119-24-4 • EC -. Chức năng công bố: Skin Conditioning, Skin Protecting. Mô tả kỹ thuật: Urea, (2,5-dioxo-4-imidazolydinyl)-, compound with galacturonic acid.",
    "74187",
    "",
    [
      "CAS 5119-24-4"
    ]
  ],
  [
    "ing-cosing-31417",
    "allantoin-glycyrrhetinic-acid",
    "Allantoin Glycyrrhetinic Acid",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Protecting, Soothing",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Protecting, Soothing. (Olean-12-en-29-oic acid, 3-hydroxy-11-oxo-, (3.beta., 20.beta.)-, compound with (2,5-dioxo-4-imidazolydinyl)urea (1:1)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #31417 • CAS 4572-09-2 • EC -. Chức năng công bố: Skin Protecting, Soothing. Mô tả kỹ thuật: Olean-12-en-29-oic acid, 3-hydroxy-11-oxo-, (3.beta., 20.beta.)-, compound with (2,5-dioxo-4-imidazolydinyl)urea (1:1).",
    "31417",
    "",
    [
      "CAS 4572-09-2"
    ]
  ],
  [
    "ing-cosing-74189",
    "allantoin-paba",
    "Allantoin Paba",
    "Màng lọc chống nắng UV (CosIng) [Cấm EU Annex II]",
    "Skin Conditioning, Uv Absorber",
    "uv_filter",
    "high",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Uv Absorber. (Urea, (2,5-dioxo-4-imidazolydinyl)-, compound with 4-aminobenzoic acid (1:1)).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/167 (EC 1223/2009).",
    "EU CosIng Ref #74189 • CAS 4207-42-5 • EC - • Annex II/167. Chức năng công bố: Skin Conditioning, Uv Absorber. Mô tả kỹ thuật: Urea, (2,5-dioxo-4-imidazolydinyl)-, compound with 4-aminobenzoic acid (1:1).",
    "74189",
    "II/167",
    [
      "CAS 4207-42-5"
    ]
  ],
  [
    "ing-cosing-74190",
    "allantoin-polygalacturonic-acid",
    "Allantoin Polygalacturonic Acid",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning, Skin Protecting",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Protecting. (D-Polygalacturonic acid, compound with (2,5-dioxo-4-imidazolydinyl)-urea).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74190 • CAS 29659-38-9 • EC -. Chức năng công bố: Skin Conditioning, Skin Protecting. Mô tả kỹ thuật: D-Polygalacturonic acid, compound with (2,5-dioxo-4-imidazolydinyl)-urea.",
    "74190",
    "",
    [
      "CAS 29659-38-9"
    ]
  ],
  [
    "ing-cosing-54297",
    "allium-cepa-bulb-extract",
    "Allium Cepa Bulb Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Allium Cepa Bulb Extract is an extract of the bulbs of the Onion, Allium cepa L., Liliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54297 • CAS 8054-39-5 • EC 232-498-2. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Allium Cepa Bulb Extract is an extract of the bulbs of the Onion, Allium cepa L., Liliaceae.",
    "54297",
    "",
    [
      "CAS 8054-39-5"
    ]
  ],
  [
    "ing-cosing-82314",
    "allium-cepa-root-extract",
    "Allium Cepa Root Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Allium Cepa Root Extract is an extract of the roots of the Onion, Allium cepa L., Liliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82314 • CAS 8054-39-5 • EC 232-498-2. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Allium Cepa Root Extract is an extract of the roots of the Onion, Allium cepa L., Liliaceae.",
    "82314",
    "",
    [
      "CAS 8054-39-5"
    ]
  ],
  [
    "ing-cosing-82298",
    "allium-fistulosum-root-extract",
    "Allium Fistulosum Root Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Allium Fistulosum Root Extract is an extract of the roots of the Bunching Onion, Allium fistulosum L., Liliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82298 • CAS 90320-33-5 • EC 291-058-8. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Allium Fistulosum Root Extract is an extract of the roots of the Bunching Onion, Allium fistulosum L., Liliaceae.",
    "82298",
    "",
    [
      "CAS 90320-33-5"
    ]
  ],
  [
    "ing-cosing-83684",
    "allium-odorum-seed-extract",
    "Allium Odorum Seed Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Allium Odorum Seed Extract is the extract of the seeds of Allium odorum L., Alliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83684 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Allium Odorum Seed Extract is the extract of the seeds of Allium odorum L., Alliaceae.",
    "83684",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-98671",
    "allium-sativum-bulb-juice",
    "Allium Sativum Bulb Juice",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Allium Sativum (Garlic) Bulb Juice).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #98671 • CAS 8008-99-9 (generic) • EC 232-371-1. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Allium Sativum (Garlic) Bulb Juice.",
    "98671",
    "",
    [
      "CAS 8008-99-9 (generic)"
    ]
  ],
  [
    "ing-cosing-96644",
    "allium-sativum-root-extract",
    "Allium Sativum Root Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Allium Sativum Root Extract is the extract of the roots of Allium sativum, Amaryllidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96644 • CAS 8008-99-9 • EC 232-371-1 (I). Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Allium Sativum Root Extract is the extract of the roots of Allium sativum, Amaryllidaceae..",
    "96644",
    "",
    [
      "CAS 8008-99-9"
    ]
  ],
  [
    "ing-cosing-96584",
    "allium-sativum-stem-extract",
    "Allium Sativum Stem Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Allium Sativum Stem Extract is the extract of the stems of Allium sativum, Amaryllidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96584 • CAS 8008-99-9 • EC 232-371-1 (I). Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Allium Sativum Stem Extract is the extract of the stems of Allium sativum, Amaryllidaceae..",
    "96584",
    "",
    [
      "CAS 8008-99-9"
    ]
  ],
  [
    "ing-cosing-86564",
    "allium-victorialis-extract",
    "Allium Victorialis Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Allium Victorialis Extract is the extract of the whole plant, Allium victorialis L., Amaryllidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86564 • CAS 97593-04-9 • EC 307-305-0. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Allium Victorialis Extract is the extract of the whole plant, Allium victorialis L., Amaryllidaceae.",
    "86564",
    "",
    [
      "CAS 97593-04-9"
    ]
  ],
  [
    "ing-cosing-41331",
    "allyl-2-methylbutoxyacetate",
    "Allyl 2-Methylbutoxyacetate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenyl (2-Methylbutoxy)acetate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/148 (EC 1223/2009).",
    "EU CosIng Ref #41331 • CAS 67634-01-9 • EC 266-804-0 • Annex III/148. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenyl (2-Methylbutoxy)acetate.",
    "41331",
    "III/148",
    [
      "CAS 67634-01-9"
    ]
  ],
  [
    "ing-cosing-41332",
    "allyl-3-5-5-trimethylhexanoate",
    "Allyl 3,5,5-Trimethylhexanoate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (hexanoic acid, 3,5,5-trimethyl-, 2-propenyl este; 2-propenyl 3,5,5-trimethyl-hexanoate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/145 (EC 1223/2009).",
    "EU CosIng Ref #41332 • CAS 71500-37-3 • EC 275-536-3 • Annex III/145. Chức năng công bố: Perfuming. Mô tả kỹ thuật: hexanoic acid, 3,5,5-trimethyl-, 2-propenyl este; 2-propenyl 3,5,5-trimethyl-hexanoate.",
    "41332",
    "III/145",
    [
      "CAS 71500-37-3"
    ]
  ],
  [
    "ing-cosing-41334",
    "allyl-butyrate",
    "Allyl Butyrate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenyl Butanoate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/135 (EC 1223/2009).",
    "EU CosIng Ref #41334 • CAS 2051-78-7 • EC 218-129-8 • Annex III/135. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenyl Butanoate.",
    "41334",
    "III/135",
    [
      "CAS 2051-78-7"
    ]
  ],
  [
    "ing-cosing-74253",
    "allyl-caproate",
    "Allyl Caproate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Astringent, Fragrance",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Astringent, Fragrance. (Allyl hexanoate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/140 (EC 1223/2009).",
    "EU CosIng Ref #74253 • CAS 123-68-2 • EC 204-642-4 • Annex III/140. Chức năng công bố: Astringent, Fragrance. Mô tả kỹ thuật: Allyl hexanoate.",
    "74253",
    "III/140",
    [
      "CAS 123-68-2"
    ]
  ],
  [
    "ing-cosing-41335",
    "allyl-cinnamate",
    "Allyl Cinnamate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenyl 3-Phenyl-2-propenoate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/136 (EC 1223/2009).",
    "EU CosIng Ref #41335 • CAS 1866-31-5 • EC 217-477-8 • Annex III/136. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenyl 3-Phenyl-2-propenoate.",
    "41335",
    "III/136",
    [
      "CAS 1866-31-5"
    ]
  ],
  [
    "ing-cosing-41336",
    "allyl-cyclohexylacetate",
    "Allyl Cyclohexylacetate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenyl cyclohexaneacetate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/137 (EC 1223/2009).",
    "EU CosIng Ref #41336 • CAS 4728-82-9 • EC 225-230-0 • Annex III/137. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenyl cyclohexaneacetate.",
    "41336",
    "III/137",
    [
      "CAS 4728-82-9"
    ]
  ],
  [
    "ing-cosing-41337",
    "allyl-cyclohexyloxyacetate",
    "Allyl Cyclohexyloxyacetate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenyl (cyclohexyloxy)acetate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/146 (EC 1223/2009).",
    "EU CosIng Ref #41337 • CAS 68901-15-5 • EC 272-657-3 • Annex III/146. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenyl (cyclohexyloxy)acetate.",
    "41337",
    "III/146",
    [
      "CAS 68901-15-5"
    ]
  ],
  [
    "ing-cosing-41338",
    "allyl-cyclohexylpropionate",
    "Allyl Cyclohexylpropionate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenyl 3-cyclohexanepropanoate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/138 (EC 1223/2009).",
    "EU CosIng Ref #41338 • CAS 2705-87-5 • EC 220-292-5 • Annex III/138. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenyl 3-cyclohexanepropanoate.",
    "41338",
    "III/138",
    [
      "CAS 2705-87-5"
    ]
  ],
  [
    "ing-cosing-41339",
    "allyl-heptanoate",
    "Allyl Heptanoate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenyl heptanoate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/139 (EC 1223/2009).",
    "EU CosIng Ref #41339 • CAS 142-19-8 • EC 205-527-1 • Annex III/139. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenyl heptanoate.",
    "41339",
    "III/139",
    [
      "CAS 142-19-8"
    ]
  ],
  [
    "ing-cosing-41340",
    "allyl-heptine-carbonate",
    "Allyl Heptine Carbonate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. ((2-Propenyl) 2-Octynoate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/152 (EC 1223/2009).",
    "EU CosIng Ref #41340 • CAS 73157-43-4 • EC 277-303-1 • Annex III/152. Chức năng công bố: Perfuming. Mô tả kỹ thuật: (2-Propenyl) 2-Octynoate.",
    "41340",
    "III/152",
    [
      "CAS 73157-43-4"
    ]
  ],
  [
    "ing-cosing-41342",
    "allyl-isovalerate",
    "Allyl Isovalerate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenyl 3-Methyl-butanoate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/141 (EC 1223/2009).",
    "EU CosIng Ref #41342 • CAS 2835-39-4 • EC 220-609-7 • Annex III/141. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenyl 3-Methyl-butanoate.",
    "41342",
    "III/141",
    [
      "CAS 2835-39-4"
    ]
  ],
  [
    "ing-cosing-41343",
    "allyl-nonanoate",
    "Allyl Nonanoate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenyl Nonanoate; Allyl oenanthate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/149 (EC 1223/2009).",
    "EU CosIng Ref #41343 • CAS 7493-72-3 • EC 231-334-7 • Annex III/149. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenyl Nonanoate; Allyl oenanthate.",
    "41343",
    "III/149",
    [
      "CAS 7493-72-3"
    ]
  ],
  [
    "ing-cosing-41344",
    "allyl-octanoate",
    "Allyl Octanoate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Octanoate; 2-Allyl Caprylate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/142 (EC 1223/2009).",
    "EU CosIng Ref #41344 • CAS 4230-97-1 • EC 224-184-9 • Annex III/142. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Octanoate; 2-Allyl Caprylate.",
    "41344",
    "III/142",
    [
      "CAS 4230-97-1"
    ]
  ],
  [
    "ing-cosing-41345",
    "allyl-phenethyl-ether",
    "Allyl Phenethyl Ether",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. ([2-(2-Propenyloxy)ethyl]-benzene).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/151a (EC 1223/2009).",
    "EU CosIng Ref #41345 • CAS 14289-65-7 • EC 238-212-2 • Annex III/151a. Chức năng công bố: Perfuming. Mô tả kỹ thuật: [2-(2-Propenyloxy)ethyl]-benzene.",
    "41345",
    "III/151a",
    [
      "CAS 14289-65-7"
    ]
  ],
  [
    "ing-cosing-41346",
    "allyl-phenoxyacetate",
    "Allyl Phenoxyacetate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenyl Phenoxy-acetate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/143 (EC 1223/2009).",
    "EU CosIng Ref #41346 • CAS 7493-74-5 • EC 231-335-2 • Annex III/143. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenyl Phenoxy-acetate.",
    "41346",
    "III/143",
    [
      "CAS 7493-74-5"
    ]
  ],
  [
    "ing-cosing-41347",
    "allyl-phenylacetate",
    "Allyl Phenylacetate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenyl Benzeneacetate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/144 (EC 1223/2009).",
    "EU CosIng Ref #41347 • CAS 1797-74-6 • EC 217-281-2 • Annex III/144. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenyl Benzeneacetate.",
    "41347",
    "III/144",
    [
      "CAS 1797-74-6"
    ]
  ],
  [
    "ing-cosing-41348",
    "allyl-propionate",
    "Allyl Propionate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenyl Propanoate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/150 (EC 1223/2009).",
    "EU CosIng Ref #41348 • CAS 2408-20-0 • EC 219-307-8 • Annex III/150. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenyl Propanoate.",
    "41348",
    "III/150",
    [
      "CAS 2408-20-0"
    ]
  ],
  [
    "ing-cosing-41349",
    "allyl-trimethylhexanoate",
    "Allyl Trimethylhexanoate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (hexanoic acid, trimethyl-, 2-propenyl ester; 2-propenyl trimethyl-hexanoate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/151 (EC 1223/2009).",
    "EU CosIng Ref #41349 • CAS 68132-80-9 • EC 268-648-9 • Annex III/151. Chức năng công bố: Perfuming. Mô tả kỹ thuật: hexanoic acid, trimethyl-, 2-propenyl ester; 2-propenyl trimethyl-hexanoate.",
    "41349",
    "III/151",
    [
      "CAS 68132-80-9"
    ]
  ],
  [
    "ing-cosing-31426",
    "almondamide-dea",
    "Almondamide DEA",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Surfactant - Foam Boosting, Viscosity Controlling",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Surfactant - Foam Boosting, Viscosity Controlling. (Almond amides, N,N-bis(2-hydroxyethyl)-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #31426 • CAS 124046-18-0 • EC - • Annex III/60. Chức năng công bố: Surfactant - Foam Boosting, Viscosity Controlling. Mô tả kỹ thuật: Almond amides, N,N-bis(2-hydroxyethyl)-.",
    "31426",
    "III/60",
    [
      "CAS 124046-18-0"
    ]
  ],
  [
    "ing-cosing-82821",
    "alnus-japonica-leaf-stem-water",
    "Alnus Japonica Leaf/Stem Water",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Hair Conditioning, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Humectant. (Alnus Japonica Leaf/Stem Water is an aqueous solution of the steam distillates obtained from the leaves and stems of Alnus japonica, Betulac).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82821 • CAS - • EC -. Chức năng công bố: Hair Conditioning, Humectant. Mô tả kỹ thuật: Alnus Japonica Leaf/Stem Water is an aqueous solution of the steam distillates obtained from the leaves and stems of Alnus japonica, Betulaceae.",
    "82821",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54342",
    "aloe-arborescens-leaf-extract",
    "Aloe Arborescens Leaf Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Moisturising, Skin Conditioning",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Moisturising, Skin Conditioning. (Aloe Arborescens Leaf Extract is an extract of the leaves of Aloe arborescens, Liliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54342 • CAS 223747-76-0 • EC -. Chức năng công bố: Moisturising, Skin Conditioning. Mô tả kỹ thuật: Aloe Arborescens Leaf Extract is an extract of the leaves of Aloe arborescens, Liliaceae.",
    "54342",
    "",
    [
      "CAS 223747-76-0"
    ]
  ],
  [
    "ing-cosing-54344",
    "aloe-arborescens-leaf-protoplasts",
    "Aloe Arborescens Leaf Protoplasts",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Aloe Arborescens Leaf Protoplasts are the protoplasts obtained from the leaves of Aloe arborescens, Liliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54344 • CAS 223747-76-0 • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Aloe Arborescens Leaf Protoplasts are the protoplasts obtained from the leaves of Aloe arborescens, Liliaceae.",
    "54344",
    "",
    [
      "CAS 223747-76-0"
    ]
  ],
  [
    "ing-cosing-86835",
    "aloe-barbadensis-callus-culture-extract",
    "Aloe Barbadensis Callus Culture Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Aloe Barbadensis Callus Culture Extract is the extract of a culture of the callus cells of Aloe barbadensis, Liliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86835 • CAS 85507-69-3 / 94349-62-9 • EC 287-390-8 / 305-181-2. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Aloe Barbadensis Callus Culture Extract is the extract of a culture of the callus cells of Aloe barbadensis, Liliaceae.",
    "86835",
    "",
    [
      "CAS 85507-69-3 / 94349-62-9"
    ]
  ],
  [
    "ing-cosing-54348",
    "aloe-barbadensis-leaf-juice-powder",
    "Aloe Barbadensis Leaf Juice Powder",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Aloe Barbadensis Leaf Juice Powder is the powder obtained from the dried juice leaves of the aloe, Aloe barbadensis, Liliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54348 • CAS 85507-69-3 / 94349-62-9 • EC 287-390-8 / 305-181-2. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Aloe Barbadensis Leaf Juice Powder is the powder obtained from the dried juice leaves of the aloe, Aloe barbadensis, Liliaceae.",
    "54348",
    "",
    [
      "CAS 85507-69-3 / 94349-62-9"
    ]
  ],
  [
    "ing-cosing-54351",
    "aloe-barbadensis-leaf-water",
    "Aloe Barbadensis Leaf Water",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (Aloe Barbadensis Leaf Water is an aqueous solution of the steam distillate obtained from the leaves of the aloe, Aloe barbadensis, Liliaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #54351 • CAS 85507-69-3 / 94349-62-9 • EC 287-390-8 / 305-181-2. Chức năng công bố: Fragrance. Mô tả kỹ thuật: Aloe Barbadensis Leaf Water is an aqueous solution of the steam distillate obtained from the leaves of the aloe, Aloe barbadensis, Liliaceae.",
    "54351",
    "",
    [
      "CAS 85507-69-3 / 94349-62-9"
    ]
  ],
  [
    "ing-cosing-54360",
    "alpha-damascone",
    "Alpha-damascone",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. ((Z)-1-(2,6,6-trimethyl-2-cyclohexen-1-yl)-2-buten-1-one).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/157 (EC 1223/2009).",
    "EU CosIng Ref #54360 • CAS 23726-94-5 / 43052-87-5 • EC 245-845-8 • Annex III/157. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: (Z)-1-(2,6,6-trimethyl-2-cyclohexen-1-yl)-2-buten-1-one.",
    "54360",
    "III/157",
    [
      "CAS 23726-94-5 / 43052-87-5"
    ]
  ],
  [
    "ing-cosing-89777",
    "alpha-glucan-oligosaccharide",
    "Alpha-glucan Oligosaccharide",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Skin Conditioning",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Skin Conditioning. (Alpha-Glucan Oligosaccharide is a glucose oligomer exhibiting a degree of polymerization ranging from 2 to 10. It is prepared by the action).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #89777. Chức năng công bố: Cleansing, Skin Conditioning. Mô tả kỹ thuật: Alpha-Glucan Oligosaccharide is a glucose oligomer exhibiting a degree of polymerization ranging from 2 to 10. It is prepared by the action of a Leuco.",
    "89777",
    "",
    []
  ],
  [
    "ing-cosing-83251",
    "alpha-glucan-oligosaccharide-1",
    "Alpha-glucan Oligosaccharide-1",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Alpha-Glucan Oligosaccharide-1 is the product obtained by the action of glucosyl transferase on Maltose, in which the degree of polymerizati).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83251 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Alpha-Glucan Oligosaccharide-1 is the product obtained by the action of glucosyl transferase on Maltose, in which the degree of polymerization ranges .",
    "83251",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-41318",
    "alpha-terpinene",
    "Alpha-terpinene",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (p-Mentha-1,3-diene; 1-Methyl-4-isopropyl-1,3-cyclohexadiene; 1-Methyl-4-(1-methylethyl)-1,3-cyclohexadiene).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/131 (EC 1223/2009).",
    "EU CosIng Ref #41318 • CAS 99-86-5 • EC 202-795-1 • Annex III/131. Chức năng công bố: Perfuming. Mô tả kỹ thuật: p-Mentha-1,3-diene; 1-Methyl-4-isopropyl-1,3-cyclohexadiene; 1-Methyl-4-(1-methylethyl)-1,3-cyclohexadiene.",
    "41318",
    "III/131",
    [
      "CAS 99-86-5"
    ]
  ],
  [
    "ing-cosing-98884",
    "alpha-viniferin",
    "Alpha-viniferin",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Filter",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Filter. (Cyclonona[1,2,3-cd:4,5,6-c'd':7,8,9-c'd']trisbenzofuran-4,9,14-triol, 2,2a,7,7a,12,12a-hexahydro-2,7,12-tris(4-hydroxyphenyl)-, (2R,2aR,7R,7).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #98884 • CAS 62218-13-7. Chức năng công bố: Uv Filter. Mô tả kỹ thuật: Cyclonona[1,2,3-cd:4,5,6-c'd':7,8,9-c'd']trisbenzofuran-4,9,14-triol, 2,2a,7,7a,12,12a-hexahydro-2,7,12-tris(4-hydroxyphenyl)-, (2R,2aR,7R,7aR,12S,12a.",
    "98884",
    "",
    [
      "CAS 62218-13-7"
    ]
  ],
  [
    "ing-cosing-54364",
    "alpinia-galanga-rhizome-extract",
    "Alpinia Galanga Rhizome Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Alpinia Galanga Rhizome Extract is an extract of the rhizomes of the Greater Galangal, Alpinia galanga (L.), Zingiberaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54364 • CAS 84625-26-3 • EC 283-399-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Alpinia Galanga Rhizome Extract is an extract of the rhizomes of the Greater Galangal, Alpinia galanga (L.), Zingiberaceae.",
    "54364",
    "",
    [
      "CAS 84625-26-3"
    ]
  ],
  [
    "ing-cosing-83406",
    "alpinia-uraiensis-leaf-water",
    "Alpinia Uraiensis Leaf Water",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Humectant",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Humectant. (Alpinia Uraiensis Leaf Water is the aqueous solution of the steam distillate obtained from the leaves of Alpinia uraiensis, Zingiberaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #83406 • CAS - • EC -. Chức năng công bố: Fragrance, Humectant. Mô tả kỹ thuật: Alpinia Uraiensis Leaf Water is the aqueous solution of the steam distillate obtained from the leaves of Alpinia uraiensis, Zingiberaceae.",
    "83406",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54306",
    "alpinia-uraiensis-stalk-leaf-water",
    "Alpinia Uraiensis Stalk/Leaf Water",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Deodorant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Deodorant. (Alpinia Uraiensis Stalk/Leaf Water is the aqueous solution of the steam distillate obtained from the stalks and leaves of Alpinia uraiensis,).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54306 • CAS - • EC -. Chức năng công bố: Antioxidant, Deodorant. Mô tả kỹ thuật: Alpinia Uraiensis Stalk/Leaf Water is the aqueous solution of the steam distillate obtained from the stalks and leaves of Alpinia uraiensis, Zingibera.",
    "54306",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54308",
    "alteromonas-ferment-extract",
    "Alteromonas Ferment Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Alteromonas Ferment Extract is an extract of the fermentation product of Alteromonas macleodii).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54308. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Alteromonas Ferment Extract is an extract of the fermentation product of Alteromonas macleodii.",
    "54308",
    "",
    []
  ],
  [
    "ing-cosing-86693",
    "alteromonas-ferment-filtrate",
    "Alteromonas Ferment Filtrate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Alteromonas Ferment Filtrate is a filtrate of the product obtained by the fermentation of a growth media by the microorganism, Alteromonas m).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86693 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Alteromonas Ferment Filtrate is a filtrate of the product obtained by the fermentation of a growth media by the microorganism, Alteromonas macleodii.",
    "86693",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88216",
    "althaea-officinalis-callus-culture-extract",
    "Althaea Officinalis Callus Culture Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Althaea Officinalis Callus Culture Extract is the extract of a culture of the callus of Marsh Mallow, Althaea officinalis L., Malvaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88216 • CAS 73049-65-7 • EC 277-254-6. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Althaea Officinalis Callus Culture Extract is the extract of a culture of the callus of Marsh Mallow, Althaea officinalis L., Malvaceae.",
    "88216",
    "",
    [
      "CAS 73049-65-7"
    ]
  ],
  [
    "ing-cosing-54312",
    "althaea-officinalis-root-extract",
    "Althaea Officinalis Root Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Althaea Officinalis Root Extract is an extract of the roots of the Marsh Mallow, Althaea officinalis L., Malvaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54312 • CAS 73049-65-7 • EC 277-254-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Althaea Officinalis Root Extract is an extract of the roots of the Marsh Mallow, Althaea officinalis L., Malvaceae.",
    "54312",
    "",
    [
      "CAS 73049-65-7"
    ]
  ],
  [
    "ing-cosing-84835",
    "althaea-rosea-root-extract",
    "Althaea Rosea Root Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Althaea Rosea Root Extract is the extract of the roots of the hollyhock, Althaea rosea, Malvaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84835 • CAS 90045-76-4 • EC 289-940-2. Chức năng công bố: Humectant. Mô tả kỹ thuật: Althaea Rosea Root Extract is the extract of the roots of the hollyhock, Althaea rosea, Malvaceae.",
    "84835",
    "",
    [
      "CAS 90045-76-4"
    ]
  ],
  [
    "ing-cosing-74191",
    "alumina",
    "Alumina",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Abrasive, Absorbent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Absorbent. (Aluminium oxide).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74191 • CAS 1344-28-1 • EC 215-691-6. Chức năng công bố: Abrasive, Absorbent. Mô tả kỹ thuật: Aluminium oxide.",
    "74191",
    "",
    [
      "CAS 1344-28-1"
    ]
  ],
  [
    "ing-cosing-31668",
    "aluminum-fluoride",
    "Aluminum Fluoride",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiplaque, Oral Care",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiplaque, Oral Care. (Aluminium fluoride).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/34 (EC 1223/2009).",
    "EU CosIng Ref #31668 • CAS 7784-18-1 • EC 232-051-1 • Annex III/34. Chức năng công bố: Antiplaque, Oral Care. Mô tả kỹ thuật: Aluminium fluoride.",
    "31668",
    "III/34",
    [
      "CAS 7784-18-1"
    ]
  ],
  [
    "ing-cosing-74215",
    "aluminum-hydroxide",
    "Aluminum Hydroxide",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Opacifying",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Opacifying. (Aluminium hydroxide).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74215 • CAS 21645-51-2 • EC 244-492-7. Chức năng công bố: Humectant, Opacifying. Mô tả kỹ thuật: Aluminium hydroxide.",
    "74215",
    "",
    [
      "aluminium hydroxide",
      "CAS 21645-51-2"
    ]
  ],
  [
    "ing-cosing-86312",
    "aluminum-iron-calcium-magnesium-germanium-silicates",
    "Aluminum Iron Calcium Magnesium Germanium Silicates",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Aluminum Iron Calcium Magnesium Germanium Silicates is a ceramic powder consisting mainly of silicon dioxide, aluminum oxide, ferric oxide,).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86312 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Aluminum Iron Calcium Magnesium Germanium Silicates is a ceramic powder consisting mainly of silicon dioxide, aluminum oxide, ferric oxide, calcium ox.",
    "86312",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-74232",
    "aluminum-silicate",
    "Aluminum Silicate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Abrasive, Absorbent",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Abrasive, Absorbent. (Aluminatesilicate (CI 77004); Aluminosilicate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/119 của EU CosIng.",
    "EU CosIng Ref #74232 • CAS 1327-36-2 • EC 215-475-1 • Annex IV/119. Chức năng công bố: Abrasive, Absorbent. Mô tả kỹ thuật: Aluminatesilicate (CI 77004); Aluminosilicate.",
    "74232",
    "IV/119",
    [
      "CAS 1327-36-2"
    ]
  ],
  [
    "ing-cosing-31809",
    "aluminum-starch-octenylsuccinate",
    "Aluminum Starch Octenylsuccinate",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Absorbent, Anticaking",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent, Anticaking. (Starch, hydrogen octenylbutanedionate, aluminum salt).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #31809 • CAS 9087-61-0 • EC -. Chức năng công bố: Absorbent, Anticaking. Mô tả kỹ thuật: Starch, hydrogen octenylbutanedionate, aluminum salt.",
    "31809",
    "",
    [
      "CAS 9087-61-0"
    ]
  ],
  [
    "ing-cosing-31810",
    "aluminum-stearate",
    "Aluminum Stearate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Anticaking, Colorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Anticaking, Colorant. (Dihydroxyaluminium stearate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/150 của EU CosIng.",
    "EU CosIng Ref #31810 • CAS 7047-84-9 • EC 230-325-5 • Annex IV/150. Chức năng công bố: Anticaking, Colorant. Mô tả kỹ thuật: Dihydroxyaluminium stearate.",
    "31810",
    "IV/150",
    [
      "aluminium monostearate",
      "CAS 7047-84-9"
    ]
  ],
  [
    "ing-cosing-74235",
    "aluminum-stearates",
    "Aluminum Stearates",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Anticaking, Emulsion Stabilising",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Anticaking, Emulsion Stabilising. (Aluminum distearate and aluminum tristearate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74235 • CAS - • EC -. Chức năng công bố: Anticaking, Emulsion Stabilising. Mô tả kỹ thuật: Aluminum distearate and aluminum tristearate.",
    "74235",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-31815",
    "aluminum-zirconium-octachlorohydrate",
    "Aluminum Zirconium Octachlorohydrate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiperspirant, Astringent",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiperspirant, Astringent. (Octaaluminium zirconium octachloride icosahydroxide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/50 (EC 1223/2009).",
    "EU CosIng Ref #31815 • CAS 98106-55-9 • EC 308-576-8 • Annex III/50. Chức năng công bố: Antiperspirant, Astringent. Mô tả kỹ thuật: Octaaluminium zirconium octachloride icosahydroxide.",
    "31815",
    "III/50",
    [
      "CAS 98106-55-9"
    ]
  ],
  [
    "ing-cosing-31816",
    "aluminum-zirconium-octachlorohydrex-gly",
    "Aluminum Zirconium Octachlorohydrex Gly",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiperspirant, Astringent",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiperspirant, Astringent. (Complex reaction product obtained from the reaction of aluminium zirconium octachlorohydrate (Al8Zr(OH)20Cl8.xH2O) and glycine).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/50 (EC 1223/2009).",
    "EU CosIng Ref #31816 • CAS 174514-58-0 • EC - • Annex III/50. Chức năng công bố: Antiperspirant, Astringent. Mô tả kỹ thuật: Complex reaction product obtained from the reaction of aluminium zirconium octachlorohydrate (Al8Zr(OH)20Cl8.xH2O) and glycine.",
    "31816",
    "III/50",
    [
      "CAS 174514-58-0"
    ]
  ],
  [
    "ing-cosing-31817",
    "aluminum-zirconium-pentachlorohydrate",
    "Aluminum Zirconium Pentachlorohydrate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiperspirant, Astringent",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiperspirant, Astringent. (Octaaluminium zirconium pentachloride tricosahydroxide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/50 (EC 1223/2009).",
    "EU CosIng Ref #31817 • CAS 98106-54-8 • EC 308-575-2 • Annex III/50. Chức năng công bố: Antiperspirant, Astringent. Mô tả kỹ thuật: Octaaluminium zirconium pentachloride tricosahydroxide.",
    "31817",
    "III/50",
    [
      "CAS 98106-54-8"
    ]
  ],
  [
    "ing-cosing-31818",
    "aluminum-zirconium-pentachlorohydrex-gly",
    "Aluminum Zirconium Pentachlorohydrex Gly",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiperspirant, Astringent",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiperspirant, Astringent. (Complex reaction product obtained from the reaction of aluminium zirconium pentachlorohydrate (Al8Zr(OH)23Cl5.xH2O) and glycine).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/50 (EC 1223/2009).",
    "EU CosIng Ref #31818 • CAS 125913-22-6 • EC - • Annex III/50. Chức năng công bố: Antiperspirant, Astringent. Mô tả kỹ thuật: Complex reaction product obtained from the reaction of aluminium zirconium pentachlorohydrate (Al8Zr(OH)23Cl5.xH2O) and glycine.",
    "31818",
    "III/50",
    [
      "CAS 125913-22-6"
    ]
  ],
  [
    "ing-cosing-31819",
    "aluminum-zirconium-tetrachlorohydrate",
    "Aluminum Zirconium Tetrachlorohydrate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiperspirant, Astringent",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiperspirant, Astringent. (Tetraaluminium zirconium tetrachloride dodecahydroxide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/50 (EC 1223/2009).",
    "EU CosIng Ref #31819 • CAS 98106-52-6 • EC 308-573-1 • Annex III/50. Chức năng công bố: Antiperspirant, Astringent. Mô tả kỹ thuật: Tetraaluminium zirconium tetrachloride dodecahydroxide..",
    "31819",
    "III/50",
    [
      "CAS 98106-52-6"
    ]
  ],
  [
    "ing-cosing-31820",
    "aluminum-zirconium-tetrachlorohydrex-gly",
    "Aluminum Zirconium Tetrachlorohydrex Gly",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiperspirant, Astringent",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiperspirant, Astringent. (Complex reaction products obtained from the reaction of aluminium zirconium tetrachlorohydrate (Al8Zr(OH)12Cl4.xH2O) and glycine).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/50 (EC 1223/2009).",
    "EU CosIng Ref #31820 • CAS 134910-86-4 • EC - • Annex III/50. Chức năng công bố: Antiperspirant, Astringent. Mô tả kỹ thuật: Complex reaction products obtained from the reaction of aluminium zirconium tetrachlorohydrate (Al8Zr(OH)12Cl4.xH2O) and glycine.",
    "31820",
    "III/50",
    [
      "CAS 134910-86-4"
    ]
  ],
  [
    "ing-cosing-31821",
    "aluminum-zirconium-tetrachlorohydrex-peg",
    "Aluminum Zirconium Tetrachlorohydrex PEG",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Deodorant",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Deodorant. (Zirconium, chloro hydroxy polyethylene glycol, aluminium complexes. Co-ordination complex prepared from the reaction of aluminium zirconium).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/50 (EC 1223/2009).",
    "EU CosIng Ref #31821 • CAS 246867-10-7 • Annex III/50. Chức năng công bố: Deodorant. Mô tả kỹ thuật: Zirconium, chloro hydroxy polyethylene glycol, aluminium complexes. Co-ordination complex prepared from the reaction of aluminium zirconium chloride h.",
    "31821",
    "III/50",
    [
      "CAS 246867-10-7"
    ]
  ],
  [
    "ing-cosing-31822",
    "aluminum-zirconium-tetrachlorohydrex-pg",
    "Aluminum Zirconium Tetrachlorohydrex Pg",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Deodorant",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Deodorant. (Aluminium zirconium chloride hydroxide, Al4ZrCl4(OH)12, reaction products with propylene glycol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/50 (EC 1223/2009).",
    "EU CosIng Ref #31822 • CAS 235433-35-9 • Annex III/50. Chức năng công bố: Deodorant. Mô tả kỹ thuật: Aluminium zirconium chloride hydroxide, Al4ZrCl4(OH)12, reaction products with propylene glycol.",
    "31822",
    "III/50",
    [
      "CAS 235433-35-9"
    ]
  ],
  [
    "ing-cosing-31823",
    "aluminum-zirconium-trichlorohydrate",
    "Aluminum Zirconium Trichlorohydrate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiperspirant, Astringent",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiperspirant, Astringent. (Tetraaluminium zirconium trichloride tridecahydroxide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/50 (EC 1223/2009).",
    "EU CosIng Ref #31823 • CAS 98106-53-7 • EC 308-574-7 • Annex III/50. Chức năng công bố: Antiperspirant, Astringent. Mô tả kỹ thuật: Tetraaluminium zirconium trichloride tridecahydroxide..",
    "31823",
    "III/50",
    [
      "CAS 98106-53-7"
    ]
  ],
  [
    "ing-cosing-31824",
    "aluminum-zirconium-trichlorohydrex-gly",
    "Aluminum Zirconium Trichlorohydrex Gly",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiperspirant, Astringent",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiperspirant, Astringent. (Complex reaction product obtained from the reaction of aluminium zirconium trichlorohydrate (Al8Zr(OH)13Cl3.xH2O) with glycine).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/50 (EC 1223/2009).",
    "EU CosIng Ref #31824 • CAS 134375-99-8 • EC - • Annex III/50. Chức năng công bố: Antiperspirant, Astringent. Mô tả kỹ thuật: Complex reaction product obtained from the reaction of aluminium zirconium trichlorohydrate (Al8Zr(OH)13Cl3.xH2O) with glycine.",
    "31824",
    "III/50",
    [
      "CAS 134375-99-8"
    ]
  ],
  [
    "ing-cosing-85759",
    "amaranthus-hypochondriacus-seed-extract",
    "Amaranthus Hypochondriacus Seed Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Amaranthus Hypochondriacus Seed Extract is the extract of the seeds of Amaranthus hypochondriacus L., Amaranthaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85759 • CAS 90320-45-9 • EC 291-071-9. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Amaranthus Hypochondriacus Seed Extract is the extract of the seeds of Amaranthus hypochondriacus L., Amaranthaceae.",
    "85759",
    "",
    [
      "CAS 90320-45-9"
    ]
  ],
  [
    "ing-cosing-93451",
    "amelanchier-alnifolia-fruit-extract",
    "Amelanchier Alnifolia Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Amelanchier Alnifolia Fruit Extract is the extract of the fruits of Amelanchier alnifolia, Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93451. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Amelanchier Alnifolia Fruit Extract is the extract of the fruits of Amelanchier alnifolia, Rosaceae..",
    "93451",
    "",
    []
  ],
  [
    "ing-cosing-88262",
    "amentoflavone",
    "Amentoflavone",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (Bis-Apigenin ; 4H-1-Benzopyran-4-one, 8-(5-(5,7-dihydroxy-4-oxo-4H-1-benzopyran-2- yl)-2-hydroxyphenyl)-5,7-dihydroxy-2-(4-hydroxyphenyl)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88262 • CAS 1617-53-4. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: Bis-Apigenin ; 4H-1-Benzopyran-4-one, 8-(5-(5,7-dihydroxy-4-oxo-4H-1-benzopyran-2- yl)-2-hydroxyphenyl)-5,7-dihydroxy-2-(4-hydroxyphenyl)- ..",
    "88262",
    "",
    [
      "CAS 1617-53-4"
    ]
  ],
  [
    "ing-cosing-54332",
    "amidinoproline",
    "Amidinoproline",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Humectant",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Humectant. (1-Aminoiminomethyl-2-pyrrolidinecarboxylic acid).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #54332 • CAS 35404-57-0 • EC -. Chức năng công bố: Fragrance, Humectant. Mô tả kỹ thuật: 1-Aminoiminomethyl-2-pyrrolidinecarboxylic acid.",
    "54332",
    "",
    [
      "CAS 35404-57-0"
    ]
  ],
  [
    "ing-cosing-74252",
    "aminoethanesulfinic-acid",
    "Aminoethanesulfinic Acid",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Reducing",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Reducing. (Ethanesulfinic acid, 2-amino-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74252 • CAS 300-84-5. Chức năng công bố: Antioxidant, Reducing. Mô tả kỹ thuật: Ethanesulfinic acid, 2-amino-.",
    "74252",
    "",
    [
      "CAS 300-84-5"
    ]
  ],
  [
    "ing-cosing-54576",
    "aminoethylpropanediol-acrylates-acrylamide-copolymer",
    "Aminoethylpropanediol-acrylates/Acrylamide Copolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Film Forming, Hair Fixing",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming, Hair Fixing. (Polymer formed from acrylamide and the aminoethylpropanediol salt of a monomer consisting of acrylic acid, methacrylic acid or one of their).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #54576 • Annex III/66. Chức năng công bố: Film Forming, Hair Fixing. Mô tả kỹ thuật: Polymer formed from acrylamide and the aminoethylpropanediol salt of a monomer consisting of acrylic acid, methacrylic acid or one of their simple est.",
    "54576",
    "III/66",
    []
  ],
  [
    "ing-cosing-86306",
    "aminolevulinic-acid-phosphate",
    "Aminolevulinic Acid Phosphate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Pentanoic Acid, 5-Amino-4-Oxo-, Phosphate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86306 • CAS 868074-65-1 • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Pentanoic Acid, 5-Amino-4-Oxo-, Phosphate.",
    "86306",
    "",
    [
      "CAS 868074-65-1"
    ]
  ],
  [
    "ing-cosing-74367",
    "aminomethyl-propanol",
    "Aminomethyl Propanol",
    "Chất điều chỉnh & đệm pH (CosIng) [Cấm EU Annex II]",
    "Buffering",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Buffering. (2-Amino-2-methylpropanol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #74367 • CAS 124-68-5 • EC 204-709-8 • Annex III/61. Chức năng công bố: Buffering. Mô tả kỹ thuật: 2-Amino-2-methylpropanol.",
    "74367",
    "III/61",
    [
      "CAS 124-68-5"
    ]
  ],
  [
    "ing-cosing-82892",
    "aminopropyl-methylenedioxyphenyl-phosphate",
    "Aminopropyl Methylenedioxyphenyl Phosphate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82892 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Protecting.",
    "82892",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54587",
    "aminopropyl-tocopheryl-phosphate",
    "Aminopropyl Tocopheryl Phosphate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (3-Aminopropyl-dl-alfa-tocopheryl phosphate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54587 • CAS 348099-49-0. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: 3-Aminopropyl-dl-alfa-tocopheryl phosphate.",
    "54587",
    "",
    [
      "CAS 348099-49-0"
    ]
  ],
  [
    "ing-cosing-31839",
    "ammonia",
    "Ammonia",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Buffering, Fragrance",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Buffering, Fragrance. (Ammonia, anhydrous).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/4 (EC 1223/2009).",
    "EU CosIng Ref #31839 • CAS 7664-41-7 • EC 231-635-3 • Annex III/4. Chức năng công bố: Buffering, Fragrance. Mô tả kỹ thuật: Ammonia, anhydrous.",
    "31839",
    "III/4",
    [
      "ammonia solution",
      "CAS 7664-41-7"
    ]
  ],
  [
    "ing-cosing-96504",
    "ammonium-acryloyldimethyltaurate-crosspolymer",
    "Ammonium Acryloyldimethyltaurate Crosspolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng) [Cấm EU Annex II]",
    "Emulsion Stabilising, Viscosity Controlling",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Viscosity Controlling. (Ammonium Acryloyldimethyltaurate Crosspolymer is a polymer of Ammonium AMPS crosslinked with Trimethylolpropane Triacrylate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #96504 • Annex III/66. Chức năng công bố: Emulsion Stabilising, Viscosity Controlling. Mô tả kỹ thuật: Ammonium Acryloyldimethyltaurate Crosspolymer is a polymer of Ammonium AMPS crosslinked with Trimethylolpropane Triacrylate..",
    "96504",
    "III/66",
    []
  ],
  [
    "ing-cosing-54593",
    "ammonium-acryloyldimethyltaurate-vp-copolymer",
    "Ammonium Acryloyldimethyltaurate/Vp Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Viscosity Controlling. (Ammonium Acryloyldimethyltaurate/VP Copolymer is a copolymer of ammonium acryloyldimethyltaurate and vinylpyrrolidone monomers).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54593. Chức năng công bố: Viscosity Controlling. Mô tả kỹ thuật: Ammonium Acryloyldimethyltaurate/VP Copolymer is a copolymer of ammonium acryloyldimethyltaurate and vinylpyrrolidone monomers.",
    "54593",
    "",
    []
  ],
  [
    "ing-cosing-31845",
    "ammonium-benzoate",
    "Ammonium Benzoate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Ammonium benzoate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/1a của EU CosIng.",
    "EU CosIng Ref #31845 • CAS 1863-63-4 • EC 217-468-9 • Annex V/1a. Chức năng công bố: Preservative. Mô tả kỹ thuật: Ammonium benzoate.",
    "31845",
    "V/1a",
    [
      "CAS 1863-63-4"
    ]
  ],
  [
    "ing-cosing-31847",
    "ammonium-bisulfite",
    "Ammonium Bisulfite",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Hair Waving Or Straightening, Preservative",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Waving Or Straightening, Preservative. (Ammonium hydrogensulphite).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/99 V/9 (EC 1223/2009).",
    "EU CosIng Ref #31847 • CAS 10192-30-0 • EC 233-469-7 • Annex III/99 V/9. Chức năng công bố: Hair Waving Or Straightening, Preservative. Mô tả kỹ thuật: Ammonium hydrogensulphite.",
    "31847",
    "III/99 V/9",
    [
      "CAS 10192-30-0"
    ]
  ],
  [
    "ing-cosing-86577",
    "ammonium-ferric-pentetate",
    "Ammonium Ferric Pentetate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Ferrate(2-), [rel-[N(R)]-N-[2-[bis[(carboxy-kappa-O)methyl]amino-kappa-N]ethyl]-N-[(S)-2-[[(carboxy-kappa-O)methyl](carboxymethyl)amino-kapp).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86577 • CAS 19529-40-9 • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Ferrate(2-), [rel-[N(R)]-N-[2-[bis[(carboxy-kappa-O)methyl]amino-kappa-N]ethyl]-N-[(S)-2-[[(carboxy-kappa-O)methyl](carboxymethyl)amino-kappa-N]ethyl].",
    "86577",
    "",
    [
      "CAS 19529-40-9"
    ]
  ],
  [
    "ing-cosing-31865",
    "ammonium-fluoride",
    "Ammonium Fluoride",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiplaque, Oral Care",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiplaque, Oral Care. (Ammonium fluoride).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/33 (EC 1223/2009).",
    "EU CosIng Ref #31865 • CAS 12125-01-8 • EC 235-185-9 • Annex III/33. Chức năng công bố: Antiplaque, Oral Care. Mô tả kỹ thuật: Ammonium fluoride.",
    "31865",
    "III/33",
    [
      "CAS 12125-01-8"
    ]
  ],
  [
    "ing-cosing-31866",
    "ammonium-fluorosilicate",
    "Ammonium Fluorosilicate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiplaque, Oral Care",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiplaque, Oral Care. (Ammonium hexafluorosilicate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/42 (EC 1223/2009).",
    "EU CosIng Ref #31866 • CAS 16919-19-0 • EC 240-968-3 • Annex III/42. Chức năng công bố: Antiplaque, Oral Care. Mô tả kỹ thuật: Ammonium hexafluorosilicate.",
    "31866",
    "III/42",
    [
      "CAS 16919-19-0"
    ]
  ],
  [
    "ing-cosing-74397",
    "ammonium-glycolate",
    "Ammonium Glycolate",
    "Chất điều chỉnh & đệm pH (CosIng)",
    "Buffering, Keratolytic",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Buffering, Keratolytic. (Acetic acid, hydroxy-, monoammonium salt).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74397 • CAS 35249-89-9. Chức năng công bố: Buffering, Keratolytic. Mô tả kỹ thuật: Acetic acid, hydroxy-, monoammonium salt.",
    "74397",
    "",
    [
      "CAS 35249-89-9"
    ]
  ],
  [
    "ing-cosing-31870",
    "ammonium-hydroxide",
    "Ammonium Hydroxide",
    "Chất điều chỉnh & đệm pH (CosIng) [Cấm EU Annex II]",
    "Buffering, Denaturant",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Buffering, Denaturant. (Ammonium hydroxyde).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/4 (EC 1223/2009).",
    "EU CosIng Ref #31870 • CAS 1336-21-6 • EC 215-647-6 • Annex III/4. Chức năng công bố: Buffering, Denaturant. Mô tả kỹ thuật: Ammonium hydroxyde.",
    "31870",
    "III/4",
    [
      "CAS 1336-21-6"
    ]
  ],
  [
    "ing-cosing-74403",
    "ammonium-lactate",
    "Ammonium Lactate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Buffering, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Buffering, Humectant. (Propanoic acid, 2-hydroxy-, ammonium salt).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74403 • CAS 515-98-0 • EC 208-214-8. Chức năng công bố: Buffering, Humectant. Mô tả kỹ thuật: Propanoic acid, 2-hydroxy-, ammonium salt.",
    "74403",
    "",
    [
      "CAS 515-98-0"
    ]
  ],
  [
    "ing-cosing-31884",
    "ammonium-monofluorophosphate",
    "Ammonium Monofluorophosphate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiplaque, Oral Care",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiplaque, Oral Care. (Phosphorofluoridic acid, monoammonium salt).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/26 (EC 1223/2009).",
    "EU CosIng Ref #31884 • CAS 20859-38-5 / 66115-19-3 • EC - / - • Annex III/26. Chức năng công bố: Antiplaque, Oral Care. Mô tả kỹ thuật: Phosphorofluoridic acid, monoammonium salt.",
    "31884",
    "III/26",
    [
      "CAS 20859-38-5 / 66115-19-3"
    ]
  ],
  [
    "ing-cosing-74419",
    "ammonium-persulfate",
    "Ammonium Persulfate",
    "Thành phần điều hòa da (CosIng)",
    "Bleaching, Oxidising",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bleaching, Oxidising. (Diammonium peroxodisulphate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74419 • CAS 7727-54-0 • EC 231-786-5. Chức năng công bố: Bleaching, Oxidising. Mô tả kỹ thuật: Diammonium peroxodisulphate.",
    "74419",
    "",
    [
      "CAS 7727-54-0"
    ]
  ],
  [
    "ing-cosing-74422",
    "ammonium-polyacrylate",
    "Ammonium Polyacrylate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Film Forming, Light Stabilizer",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Film Forming, Light Stabilizer. (2-Propenoic acid, homopolymer, ammonium salt).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74422 • CAS 9003-03-6 • EC -. Chức năng công bố: Film Forming, Light Stabilizer. Mô tả kỹ thuật: 2-Propenoic acid, homopolymer, ammonium salt.",
    "74422",
    "",
    [
      "CAS 9003-03-6"
    ]
  ],
  [
    "ing-cosing-31896",
    "ammonium-propionate",
    "Ammonium Propionate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Ammonium propionate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/2 của EU CosIng.",
    "EU CosIng Ref #31896 • CAS 17496-08-1 • EC 241-503-7 • Annex V/2. Chức năng công bố: Preservative. Mô tả kỹ thuật: Ammonium propionate.",
    "31896",
    "V/2",
    [
      "CAS 17496-08-1"
    ]
  ],
  [
    "ing-cosing-54602",
    "ammonium-silver-zinc-aluminum-silicate",
    "Ammonium Silver Zinc Aluminum Silicate",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Absorbent, Deodorant",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Absorbent, Deodorant. (Silver Zinc Zeolite (Zeolite, LTA framework type, surface-modified with silver and zinc ions). This entry covers LTA framework type zeolite).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/1597 (EC 1223/2009).",
    "EU CosIng Ref #54602 • CAS 130328-20-0 • EC 603-404-0 • Annex II/1597. Chức năng công bố: Absorbent, Deodorant. Mô tả kỹ thuật: Silver Zinc Zeolite (Zeolite, LTA framework type, surface-modified with silver and zinc ions). This entry covers LTA framework type zeolite which has .",
    "54602",
    "II/1597",
    [
      "CAS 130328-20-0"
    ]
  ],
  [
    "ing-cosing-31900",
    "ammonium-sulfite",
    "Ammonium Sulfite",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Hair Waving Or Straightening, Preservative",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Waving Or Straightening, Preservative. (Ammonium sulphite).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/99 V/9 (EC 1223/2009).",
    "EU CosIng Ref #31900 • CAS 10196-04-0 • EC 233-484-9 • Annex III/99 V/9. Chức năng công bố: Hair Waving Or Straightening, Preservative. Mô tả kỹ thuật: Ammonium sulphite.",
    "31900",
    "III/99 V/9",
    [
      "CAS 10196-04-0"
    ]
  ],
  [
    "ing-cosing-31902",
    "ammonium-thioglycolate",
    "Ammonium Thioglycolate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Depilatory, Hair Waving Or Straightening",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Depilatory, Hair Waving Or Straightening. (Ammonium mercaptoacetate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/2a (EC 1223/2009).",
    "EU CosIng Ref #31902 • CAS 5421-46-5 • EC 226-540-9 • Annex III/2a. Chức năng công bố: Depilatory, Hair Waving Or Straightening. Mô tả kỹ thuật: Ammonium mercaptoacetate.",
    "31902",
    "III/2a",
    [
      "CAS 5421-46-5"
    ]
  ],
  [
    "ing-cosing-99100",
    "ammonium-xanthommatin",
    "Ammonium Xanthommatin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Ammonium Xanthommatin is the organic compound that conforms to the formula:).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #99100 • CAS 521-58-4 (free base). Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Ammonium Xanthommatin is the organic compound that conforms to the formula:.",
    "99100",
    "",
    [
      "CAS 521-58-4 (free base)"
    ]
  ],
  [
    "ing-cosing-83764",
    "amorphophallus-konjac-root-extract",
    "Amorphophallus Konjac Root Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Film Forming, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Humectant. (Amorphophallus Konjac Root Extract is the extract of the roots of Amorphophallus konjac, Araceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83764 • CAS 37220-17-0 • EC 253-404-6. Chức năng công bố: Film Forming, Humectant. Mô tả kỹ thuật: Amorphophallus Konjac Root Extract is the extract of the roots of Amorphophallus konjac, Araceae.",
    "83764",
    "",
    [
      "CAS 37220-17-0"
    ]
  ],
  [
    "ing-cosing-74436",
    "amp-acrylates-copolymer",
    "Amp-acrylates Copolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Film Forming",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming. (AMP-Acrylates Copolymer is the aminomethyl propanol salt of Acrylates Copolymer (q.v.)).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #74436 • Annex III/61. Chức năng công bố: Film Forming. Mô tả kỹ thuật: AMP-Acrylates Copolymer is the aminomethyl propanol salt of Acrylates Copolymer (q.v.).",
    "74436",
    "III/61",
    []
  ],
  [
    "ing-cosing-91190",
    "amp-acrylates-polyacrylate-crosspolymer-9",
    "Amp-acrylates Polyacrylate Crosspolymer-9",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Film Forming",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming. (AMP-Acrylates Polyacrylate Crosspolymer-9 is a polymer of hydroxyethylacrylate, methoxyethylacrylate, and one or more monomers of acrylic ac).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 III/61 (EC 1223/2009).",
    "EU CosIng Ref #91190 • Annex III/66 III/61. Chức năng công bố: Film Forming. Mô tả kỹ thuật: AMP-Acrylates Polyacrylate Crosspolymer-9 is a polymer of hydroxyethylacrylate, methoxyethylacrylate, and one or more monomers of acrylic acid, methac.",
    "91190",
    "III/66 III/61",
    []
  ],
  [
    "ing-cosing-54612",
    "amp-acrylates-allyl-methacrylate-copolymer",
    "Amp-acrylates/Allyl Methacrylate Copolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Film Forming, Hair Fixing",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming, Hair Fixing. (Amp-Acrylates/Allyl Methacrylate Copolymer is the aminomethylpropanol salt of a copolymer of allyl methacrylate and one or more monomers con).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #54612 • Annex III/61. Chức năng công bố: Film Forming, Hair Fixing. Mô tả kỹ thuật: Amp-Acrylates/Allyl Methacrylate Copolymer is the aminomethylpropanol salt of a copolymer of allyl methacrylate and one or more monomers consisting of.",
    "54612",
    "III/61",
    []
  ],
  [
    "ing-cosing-31912",
    "amp-acrylates-diacetoneacrylamide-copolymer",
    "Amp-acrylates/Diacetoneacrylamide Copolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Film Forming, Hair Fixing",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming, Hair Fixing. (AMP-Acrylates/Diacetoneacrylamide Copolymer is a polymer of diacetoneacrylamide and the aminomethylpropanol salt of a monomer consisting of).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 III/66 (EC 1223/2009).",
    "EU CosIng Ref #31912 • Annex III/61 III/66. Chức năng công bố: Film Forming, Hair Fixing. Mô tả kỹ thuật: AMP-Acrylates/Diacetoneacrylamide Copolymer is a polymer of diacetoneacrylamide and the aminomethylpropanol salt of a monomer consisting of acrylic ac.",
    "31912",
    "III/61 III/66",
    []
  ],
  [
    "ing-cosing-31913",
    "amp-acrylates-dimethylaminoethylmethacrylate-copolymer",
    "Amp-acrylates/Dimethylaminoethylmethacrylate Copolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Film Forming, Hair Fixing",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming, Hair Fixing. (Copolymer of dimethylaminoethyl methacrylate and a 2-methyl-2-amino-1-propanol salt of a monomer consisting of acrylic acid, methacrylic aci).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #31913 • Annex III/61. Chức năng công bố: Film Forming, Hair Fixing. Mô tả kỹ thuật: Copolymer of dimethylaminoethyl methacrylate and a 2-methyl-2-amino-1-propanol salt of a monomer consisting of acrylic acid, methacrylic acid or one o.",
    "31913",
    "III/61",
    []
  ],
  [
    "ing-cosing-54615",
    "amp-acrylates-ethylhexyl-acrylate-copolymer",
    "Amp-acrylates/Ethylhexyl Acrylate Copolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Film Forming",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming. (Amp-acrylates/ethylhexyl acrylate copolymer is the Aminomethyl Propanol salt of a copolymer of ethylhexyl acrylate and one or more monomers).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #54615 • Annex III/61. Chức năng công bố: Film Forming. Mô tả kỹ thuật: Amp-acrylates/ethylhexyl acrylate copolymer is the Aminomethyl Propanol salt of a copolymer of ethylhexyl acrylate and one or more monomers consisting.",
    "54615",
    "III/61",
    []
  ],
  [
    "ing-cosing-98031",
    "amp-acrylates-vinyl-isodecanoate-crosspolymer",
    "Amp-acrylates/Vinyl Isodecanoate Crosspolymer",
    "Chất hút ẩm / Giữ ẩm da (CosIng) [Cấm EU Annex II]",
    "Dispersing Non-Surfactant, Emulsion Stabilising",
    "humectant",
    "high",
    0,
    "Công dụng theo EU CosIng: Dispersing Non-Surfactant, Emulsion Stabilising. (AMP-Acrylates/Vinyl Isodecanoate Crosspolymer is the Aminomethyl Propanol salt of Acrylates/Vinyl Isodecanoate Crosspolymer).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #98031 • Annex III/61. Chức năng công bố: Dispersing Non-Surfactant, Emulsion Stabilising. Mô tả kỹ thuật: AMP-Acrylates/Vinyl Isodecanoate Crosspolymer is the Aminomethyl Propanol salt of Acrylates/Vinyl Isodecanoate Crosspolymer..",
    "98031",
    "III/61",
    []
  ],
  [
    "ing-cosing-90864",
    "amp-c8-18-perfluoroalkylethyl-phosphate",
    "Amp-C8-18 Perfluoroalkylethyl Phosphate",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Emulsion Stabilising, Solvent",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Solvent. (AMP-C8-18 Perfluoroalkylethyl Phosphate is the aminomethylpropanol salt of a complex mixture of esters of phosphoric acid and a perfluoroalk).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #90864 • Annex III/61. Chức năng công bố: Emulsion Stabilising, Solvent. Mô tả kỹ thuật: AMP-C8-18 Perfluoroalkylethyl Phosphate is the aminomethylpropanol salt of a complex mixture of esters of phosphoric acid and a perfluoroalkylethyl al.",
    "90864",
    "III/61",
    []
  ],
  [
    "ing-cosing-74443",
    "amp-isostearoyl-hydrolyzed-collagen",
    "Amp-isostearoyl Hydrolyzed Collagen",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Antistatic, Cleansing",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Antistatic, Cleansing. (Collagen, hydrolyzates, isostearoyl, compounds with 2-amino-2-methyl-1-propanol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #74443 • CAS 222400-36-4 • EC - • Annex III/61. Chức năng công bố: Antistatic, Cleansing. Mô tả kỹ thuật: Collagen, hydrolyzates, isostearoyl, compounds with 2-amino-2-methyl-1-propanol.",
    "74443",
    "III/61",
    [
      "CAS 222400-36-4"
    ]
  ],
  [
    "ing-cosing-85680",
    "amp-isostearoyl-hydrolyzed-corn-protein",
    "Amp-isostearoyl Hydrolyzed Corn Protein",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (AMP-Isostearoyl Hydrolyzed Corn Protein is the aminomethyl propanol salt of the condensation product of isostearic acid chloride with Hydrol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #85680 • CAS - • EC - • Annex III/61. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: AMP-Isostearoyl Hydrolyzed Corn Protein is the aminomethyl propanol salt of the condensation product of isostearic acid chloride with Hydrolyzed Corn .",
    "85680",
    "III/61",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54618",
    "amp-isostearoyl-hydrolyzed-elastin",
    "Amp-isostearoyl Hydrolyzed Elastin",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Elastin, hydrolyzates, isostearoyl, compounds with 2-amino-2-methyl-1-propanol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #54618 • Annex III/61. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Elastin, hydrolyzates, isostearoyl, compounds with 2-amino-2-methyl-1-propanol.",
    "54618",
    "III/61",
    []
  ],
  [
    "ing-cosing-54619",
    "amp-isostearoyl-hydrolyzed-keratin",
    "Amp-isostearoyl Hydrolyzed Keratin",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Cleansing, Hair Conditioning",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Cleansing, Hair Conditioning. (Amp-Isostearoyl Hydrolyzed Keratin is the aminomethylpropanol salt of the condensation product of isostearic acid chloride with Hydrolyzed K).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #54619 • Annex III/61. Chức năng công bố: Cleansing, Hair Conditioning. Mô tả kỹ thuật: Amp-Isostearoyl Hydrolyzed Keratin is the aminomethylpropanol salt of the condensation product of isostearic acid chloride with Hydrolyzed Keratin.",
    "54619",
    "III/61",
    []
  ],
  [
    "ing-cosing-54620",
    "amp-isostearoyl-hydrolyzed-silk",
    "Amp-isostearoyl Hydrolyzed Silk",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning, Nail Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Nail Conditioning. (Amp-Isostearoyl Hydrolyzed Silk is the aminomethylpropanol salt of the condensation product of isostearic acid chloride with Hydrolyzed Silk).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #54620 • Annex III/61. Chức năng công bố: Hair Conditioning, Nail Conditioning. Mô tả kỹ thuật: Amp-Isostearoyl Hydrolyzed Silk is the aminomethylpropanol salt of the condensation product of isostearic acid chloride with Hydrolyzed Silk.",
    "54620",
    "III/61",
    []
  ],
  [
    "ing-cosing-74444",
    "amp-isostearoyl-hydrolyzed-soy-protein",
    "Amp-isostearoyl Hydrolyzed Soy Protein",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Cleansing, Hair Conditioning",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Cleansing, Hair Conditioning. (Protein hydrolyzates, soya, reaction products with isostearoyl chloride, compounds with 2-amino-2-methyl-1-propanol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #74444 • CAS 156715-45-6 • Annex III/61. Chức năng công bố: Cleansing, Hair Conditioning. Mô tả kỹ thuật: Protein hydrolyzates, soya, reaction products with isostearoyl chloride, compounds with 2-amino-2-methyl-1-propanol.",
    "74444",
    "III/61",
    [
      "CAS 156715-45-6"
    ]
  ],
  [
    "ing-cosing-74445",
    "amp-isostearoyl-hydrolyzed-wheat-protein",
    "Amp-isostearoyl Hydrolyzed Wheat Protein",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Cleansing, Hair Conditioning",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Cleansing, Hair Conditioning. (Protein hydrolyzates, wheat, isostearoyl-, compounds with 2-amino-2-methyl-1-propanol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #74445 • CAS 222400-35-3 • Annex III/61. Chức năng công bố: Cleansing, Hair Conditioning. Mô tả kỹ thuật: Protein hydrolyzates, wheat, isostearoyl-, compounds with 2-amino-2-methyl-1-propanol.",
    "74445",
    "III/61",
    [
      "CAS 222400-35-3"
    ]
  ],
  [
    "ing-cosing-54621",
    "amp-isostearoyl-wheat-corn-soy-amino-acids",
    "Amp-isostearoyl Wheat/Corn/Soy Amino Acids",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Skin Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (AMP-isostearoyl Wheat/corn/soy amino acids is the aminomethylpropanol salt of the condensation product of isostearic acid chloride with a mi).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #54621 • Annex III/61. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: AMP-isostearoyl Wheat/corn/soy amino acids is the aminomethylpropanol salt of the condensation product of isostearic acid chloride with a mixture of a.",
    "54621",
    "III/61",
    []
  ],
  [
    "ing-cosing-31914",
    "ampd-acrylates-diacetoneacrylamide-copolymer",
    "Ampd-acrylates/Diacetoneacrylamide Copolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Film Forming, Hair Fixing",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming, Hair Fixing. (AMPD-Acrylates/Diacetoneacrylamide Copolymer is a polymer of diacetoneacrylamide and the aminomethyl propanediol salt of a monomer consistin).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #31914 • Annex III/66. Chức năng công bố: Film Forming, Hair Fixing. Mô tả kỹ thuật: AMPD-Acrylates/Diacetoneacrylamide Copolymer is a polymer of diacetoneacrylamide and the aminomethyl propanediol salt of a monomer consisting of acryl.",
    "31914",
    "III/66",
    []
  ],
  [
    "ing-cosing-97053",
    "amps-hema-crosspolymer",
    "Amps/Hema Crosspolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng) [Cấm EU Annex II]",
    "Viscosity Controlling",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Viscosity Controlling. (AMPS/HEMA Crosspolymer is a copolymer of 2-Acrylamido-2-Methylpropane Sulfonic Acid and HEMA crosslinked with N,N'-methylene-bis-acrylamide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/33 (EC 1223/2009).",
    "EU CosIng Ref #97053 • Annex III/33. Chức năng công bố: Viscosity Controlling. Mô tả kỹ thuật: AMPS/HEMA Crosspolymer is a copolymer of 2-Acrylamido-2-Methylpropane Sulfonic Acid and HEMA crosslinked with N,N'-methylene-bis-acrylamide..",
    "97053",
    "III/33",
    []
  ],
  [
    "ing-cosing-31923",
    "amyl-cinnamal",
    "Amyl Cinnamal",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Benzylideneheptanal).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/67 (EC 1223/2009).",
    "EU CosIng Ref #31923 • CAS 122-40-7 • EC 204-541-5 • Annex III/67. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Benzylideneheptanal.",
    "31923",
    "III/67",
    [
      "CAS 122-40-7"
    ]
  ],
  [
    "ing-cosing-39033",
    "amylcinnamyl-alcohol",
    "Amylcinnamyl Alcohol",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Pentyl-3-phenylprop-2-en-1-ol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/74 (EC 1223/2009).",
    "EU CosIng Ref #39033 • CAS 101-85-9 • EC 202-982-8 • Annex III/74. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Pentyl-3-phenylprop-2-en-1-ol.",
    "39033",
    "III/74",
    [
      "CAS 101-85-9"
    ]
  ],
  [
    "ing-cosing-39037",
    "amylcyclopentenone",
    "Amylcyclopentenone",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Pentylcyclopent-2-en-1-one).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/153 (EC 1223/2009).",
    "EU CosIng Ref #39037 • CAS 25564-22-1 • EC 247-104-4 • Annex III/153. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Pentylcyclopent-2-en-1-one.",
    "39037",
    "III/153",
    [
      "CAS 25564-22-1"
    ]
  ],
  [
    "ing-cosing-83148",
    "amylose",
    "Amylose",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Amylose).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83148 • CAS 9005-82-7 • EC 232-685-9. Chức năng công bố: Humectant. Mô tả kỹ thuật: Amylose.",
    "83148",
    "",
    [
      "CAS 9005-82-7"
    ]
  ],
  [
    "ing-cosing-39052",
    "amylvinylcarbinyl-acetate",
    "Amylvinylcarbinyl Acetate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Oct-1-en-3-yl acetate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/174 (EC 1223/2009).",
    "EU CosIng Ref #39052 • CAS 2442-10-6 • EC 219-474-7 • Annex III/174. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Oct-1-en-3-yl acetate.",
    "39052",
    "III/174",
    [
      "CAS 2442-10-6"
    ]
  ],
  [
    "ing-cosing-89460",
    "anadenanthera-colubrina-bark-extract",
    "Anadenanthera Colubrina Bark Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Anadenanthera Colubrina Bark Extract is the extract of the bark of Anadenanthera colubrina).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89460 • CAS 1011294-33-9. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Anadenanthera Colubrina Bark Extract is the extract of the bark of Anadenanthera colubrina.",
    "89460",
    "",
    [
      "CAS 1011294-33-9"
    ]
  ],
  [
    "ing-cosing-85981",
    "ananas-erectifolius-leaf-juice",
    "Ananas Erectifolius Leaf Juice",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Ananas Erectifolius Leaf Juice is the juice expressed from the leaves of Ananas erectifolius, Bromeliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85981 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Ananas Erectifolius Leaf Juice is the juice expressed from the leaves of Ananas erectifolius, Bromeliaceae.",
    "85981",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85828",
    "androsace-umbellata-extract",
    "Androsace Umbellata Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Androsace Umbellata Extract is the extract of the whole plant, Androsace umbellata, Primulaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85828 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Androsace Umbellata Extract is the extract of the whole plant, Androsace umbellata, Primulaceae.",
    "85828",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-84013",
    "angelica-furcijuga-flower-leaf-stem-extract",
    "Angelica Furcijuga Flower/Leaf/Stem Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Angelica Furcijuga Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of Angelica furcijuga, Apiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84013 • CAS - • EC -. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Angelica Furcijuga Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of Angelica furcijuga, Apiaceae.",
    "84013",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82322",
    "angelica-keiskei-extract",
    "Angelica Keiskei Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Astringent",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Angelica Keiskei Extract is the extract of the whole plant angelica, Angelica keiskei, Apiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82322 • CAS - • EC -. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Angelica Keiskei Extract is the extract of the whole plant angelica, Angelica keiskei, Apiaceae.",
    "82322",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-84183",
    "angoroside-c",
    "Angoroside C",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (β-D-Glucopyranoside, 2-(3-Hydroxy-4-Methoxyphenyl)Ethyl O-α-L-Arabinopyranosyl-(1-→6)-O-[6-Deoxy-α-L-Mannopyranosyl-(1-→3)]-, 4-[(2E)-3-(4-H).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84183 • CAS 115909-22-3 • EC -. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: β-D-Glucopyranoside, 2-(3-Hydroxy-4-Methoxyphenyl)Ethyl O-α-L-Arabinopyranosyl-(1-→6)-O-[6-Deoxy-α-L-Mannopyranosyl-(1-→3)]-, 4-[(2E)-3-(4-Hydroxy-3-M.",
    "84183",
    "",
    [
      "CAS 115909-22-3"
    ]
  ],
  [
    "ing-cosing-91742",
    "anhydrogalactose",
    "Anhydrogalactose",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (3,6-Anhydro-L-galactose,L-Galactose, 3,6-anhydro-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #91742 • CAS 28251-55-0. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: 3,6-Anhydro-L-galactose,L-Galactose, 3,6-anhydro-.",
    "91742",
    "",
    [
      "CAS 28251-55-0"
    ]
  ],
  [
    "ing-cosing-92291",
    "anhydroglucitol",
    "Anhydroglucitol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antiplaque, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antiplaque, Humectant. (D-Glucitol, 1,5-anhydro-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #92291 • CAS 154-58-5 • EC 205-829-3. Chức năng công bố: Antiplaque, Humectant. Mô tả kỹ thuật: D-Glucitol, 1,5-anhydro-.",
    "92291",
    "",
    [
      "CAS 154-58-5"
    ]
  ],
  [
    "ing-cosing-96747",
    "anhydroglucityl-gallate",
    "Anhydroglucityl Gallate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Anhydroglucityl Gallate is the organic compound that conforms to the formula:).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96747 • CAS 82151-97-1. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Anhydroglucityl Gallate is the organic compound that conforms to the formula:.",
    "96747",
    "",
    [
      "CAS 82151-97-1"
    ]
  ],
  [
    "ing-cosing-54477",
    "anhydroxylitol",
    "Anhydroxylitol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (D-Xylitol, 1,4-Anhydro-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54477 • CAS 53448-53-6 • EC 258-560-9. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: D-Xylitol, 1,4-Anhydro-.",
    "54477",
    "",
    [
      "CAS 53448-53-6"
    ]
  ],
  [
    "ing-cosing-74308",
    "anise-alcohol",
    "Anise Alcohol",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Benzyl alcohol, p-methoxy-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/80 (EC 1223/2009).",
    "EU CosIng Ref #74308 • CAS 105-13-5 • EC 203-273-6 • Annex III/80. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Benzyl alcohol, p-methoxy-.",
    "74308",
    "III/80",
    [
      "CAS 105-13-5"
    ]
  ],
  [
    "ing-cosing-54484",
    "anserine",
    "Anserine",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (L-Histidine, beta-Alanyl-3-Methyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54484 • CAS 584-85-0 • EC 209-545-0. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: L-Histidine, beta-Alanyl-3-Methyl-.",
    "54484",
    "",
    [
      "CAS 584-85-0"
    ]
  ],
  [
    "ing-cosing-74310",
    "anthemis-nobilis-flower-oil",
    "Anthemis Nobilis Flower Oil",
    "Tinh dầu thơm thực vật (CosIng)",
    "Fragrance, Perfuming",
    "essential_oil",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Chamomile Oil-Roman. Anthemis Nobilis Flower Oil is the volatile oil distilled from the dried flower heads of the Roman Chamomile, Anthemis).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74310 • CAS 84649-86-5 / 8015-92-7 • EC 283-467-5 / -. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Chamomile Oil-Roman. Anthemis Nobilis Flower Oil is the volatile oil distilled from the dried flower heads of the Roman Chamomile, Anthemis nobilis L..",
    "74310",
    "",
    [
      "CAS 84649-86-5 / 8015-92-7"
    ]
  ],
  [
    "ing-cosing-31949",
    "anthocyanins",
    "Anthocyanins",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Colorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Colorant. (Anthocyanins is a substance obtained by the physical processing of edible fruits or vegetables. Enocyanin. Grape skin extract; Anthocyanins,).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/149 của EU CosIng.",
    "EU CosIng Ref #31949 • CAS 11029-12-2 • EC - • Annex IV/149. Chức năng công bố: Colorant. Mô tả kỹ thuật: Anthocyanins is a substance obtained by the physical processing of edible fruits or vegetables. Enocyanin. Grape skin extract; Anthocyanins, grape.",
    "31949",
    "IV/149",
    [
      "CAS 11029-12-2"
    ]
  ],
  [
    "ing-cosing-85203",
    "apigenin",
    "Apigenin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (5,7-dihydroxy-2-(4-hydroxyphenyl)-4-benzopyrone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85203 • CAS 520-36-5 • EC 208-292-3. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: 5,7-dihydroxy-2-(4-hydroxyphenyl)-4-benzopyrone.",
    "85203",
    "",
    [
      "CAS 520-36-5"
    ]
  ],
  [
    "ing-cosing-84195",
    "apios-americana-root-extract",
    "Apios Americana Root Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning - Emollient",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning - Emollient. (Apios Americana Root Extract is the extract of the roots of Apios americana, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84195 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning - Emollient. Mô tả kỹ thuật: Apios Americana Root Extract is the extract of the roots of Apios americana, Fabaceae.",
    "84195",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-39187",
    "apium-graveolens-seed-extract",
    "Apium Graveolens Seed Extract",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antioxidant, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Perfuming. (Apium Graveolens Seed Extract is an extract obtained from the seeds of the celery, Apium graveolens L., Umbelliferae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #39187 • CAS 89997-35-3 • EC 289-668-4. Chức năng công bố: Antioxidant, Perfuming. Mô tả kỹ thuật: Apium Graveolens Seed Extract is an extract obtained from the seeds of the celery, Apium graveolens L., Umbelliferae.",
    "39187",
    "",
    [
      "CAS 89997-35-3"
    ]
  ],
  [
    "ing-cosing-83846",
    "apium-graveolens-stem-extract",
    "Apium Graveolens Stem Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Apium Graveolens Stem Extract is the extract of the stem of the celery, Apium graveolens L., Umbelliferae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83846 • CAS 89997-35-3 • EC 289-668-4. Chức năng công bố: Humectant. Mô tả kỹ thuật: Apium Graveolens Stem Extract is the extract of the stem of the celery, Apium graveolens L., Umbelliferae.",
    "83846",
    "",
    [
      "CAS 89997-35-3"
    ]
  ],
  [
    "ing-cosing-83133",
    "apo-lactoferrin",
    "Apo-lactoferrin",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Hair Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Apo-Lactoferrin is the iron-depleted form of Lactoferrin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83133 • CAS - • EC -. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Apo-Lactoferrin is the iron-depleted form of Lactoferrin.",
    "83133",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-31956",
    "apricotamide-dea",
    "Apricotamide DEA",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Surfactant - Cleansing, Surfactant - Foam Boosting",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Foam Boosting. (Amides, apricot kernel oil, N,N-bis(2-hydroxyethyl)-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #31956 • CAS 185123-36-8 • EC - • Annex III/60. Chức năng công bố: Surfactant - Cleansing, Surfactant - Foam Boosting. Mô tả kỹ thuật: Amides, apricot kernel oil, N,N-bis(2-hydroxyethyl)-.",
    "31956",
    "III/60",
    [
      "CAS 185123-36-8"
    ]
  ],
  [
    "ing-cosing-93636",
    "arabinose",
    "Arabinose",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Anhydroarabinose,D-Arabinose,(2S,3R,4R)-2,3,4,5-tetrahydroxypentanal).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93636 • CAS 10323-20-3 • EC 233-708-5 (I). Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Anhydroarabinose,D-Arabinose,(2S,3R,4R)-2,3,4,5-tetrahydroxypentanal.",
    "93636",
    "",
    [
      "CAS 10323-20-3"
    ]
  ],
  [
    "ing-cosing-74353",
    "arachidic-acid",
    "Arachidic Acid",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Opacifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Opacifying. (Icosanoic acid).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74353 • CAS 506-30-9 • EC 208-031-3. Chức năng công bố: Cleansing, Opacifying. Mô tả kỹ thuật: Icosanoic acid.",
    "74353",
    "",
    [
      "CAS 506-30-9"
    ]
  ],
  [
    "ing-cosing-74355",
    "arachidyl-alcohol",
    "Arachidyl Alcohol",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Emulsion Stabilising, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Skin Conditioning - Emollient. (Icosan-1-ol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74355 • CAS 629-96-9 • EC 211-119-4. Chức năng công bố: Emulsion Stabilising, Skin Conditioning - Emollient. Mô tả kỹ thuật: Icosan-1-ol.",
    "74355",
    "",
    [
      "CAS 629-96-9"
    ]
  ],
  [
    "ing-cosing-54563",
    "arachidyl-glucoside",
    "Arachidyl Glucoside",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (D-glucose, 1-eicosanol ether).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #54563. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: D-glucose, 1-eicosanol ether.",
    "54563",
    "",
    []
  ],
  [
    "ing-cosing-74357",
    "arachidyl-glycol",
    "Arachidyl Glycol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Viscosity Controlling",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Viscosity Controlling. (Icosane-1,2-diol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74357 • CAS 39825-93-9 • EC 254-647-0. Chức năng công bố: Humectant, Viscosity Controlling. Mô tả kỹ thuật: Icosane-1,2-diol.",
    "74357",
    "",
    [
      "CAS 39825-93-9"
    ]
  ],
  [
    "ing-cosing-86953",
    "arbutinyl-undecylenate",
    "Arbutinyl Undecylenate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Arbutinyl Undecylenate is the ester of Arbutin and Undecylenic Acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86953 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Arbutinyl Undecylenate is the ester of Arbutin and Undecylenic Acid.",
    "86953",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83830",
    "arbutus-unedo-fruit-extract",
    "Arbutus Unedo Fruit Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Arbutus Unedo Fruit Extract is the extract of the fruit of the Strawbery Tree, Arbutus unedo L., Ericaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83830 • CAS 84012-12-4 • EC 281-657-2. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Arbutus Unedo Fruit Extract is the extract of the fruit of the Strawbery Tree, Arbutus unedo L., Ericaceae.",
    "83830",
    "",
    [
      "CAS 84012-12-4"
    ]
  ],
  [
    "ing-cosing-88731",
    "arctigenin",
    "Arctigenin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (2(3H)-Furanone, 4-[(3,4-dimethoxyphenyl)methyl]dihydro-3-[(4-hydroxy-3-methoxyphenyl)methyl]-, (3R,4R)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88731 • CAS 7770-78-7. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 2(3H)-Furanone, 4-[(3,4-dimethoxyphenyl)methyl]dihydro-3-[(4-hydroxy-3-methoxyphenyl)methyl]-, (3R,4R)-.",
    "88731",
    "",
    [
      "CAS 7770-78-7"
    ]
  ],
  [
    "ing-cosing-90080",
    "arctiin",
    "Arctiin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Arctigenin-4-glucoside,2(3H)-Furanone, 4-[(3,4-dimethoxyphenyl)methyl]-3-[[(4-(\\b-D-glucopyranosyloxy)-3-methoxyphenyl]methyl]dihydro-, (3R,).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #90080 • CAS 20362-31-6 -1073499-63-4. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Arctigenin-4-glucoside,2(3H)-Furanone, 4-[(3,4-dimethoxyphenyl)methyl]-3-[[(4-(\\b-D-glucopyranosyloxy)-3-methoxyphenyl]methyl]dihydro-, (3R,4R)-.",
    "90080",
    "",
    [
      "CAS 20362-31-6 -1073499-63-4"
    ]
  ],
  [
    "ing-cosing-54570",
    "arctium-lappa-fruit-extract",
    "Arctium Lappa Fruit Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Arctium Lappa Fruit Extract is an extract of the fruit of the Burdock, Arctium lappa L., Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54570 • CAS 84012-13-5 • EC 281-658-8. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Arctium Lappa Fruit Extract is an extract of the fruit of the Burdock, Arctium lappa L., Asteraceae.",
    "54570",
    "",
    [
      "CAS 84012-13-5"
    ]
  ],
  [
    "ing-cosing-54489",
    "arctostaphylos-uva-ursi-leaf-powder",
    "Arctostaphylos Uva Ursi Leaf Powder",
    "Thành phần điều hòa da (CosIng)",
    "Bleaching, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bleaching, Skin Conditioning. (Arctostaphylos Uva Ursi Leaf Powder is the powder obtained from the dried, ground leaves of the Bearberry, Arctostaphylos uva-ursi (L.), Eri).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54489 • CAS 84776-10-3 • EC 283-934-3. Chức năng công bố: Bleaching, Skin Conditioning. Mô tả kỹ thuật: Arctostaphylos Uva Ursi Leaf Powder is the powder obtained from the dried, ground leaves of the Bearberry, Arctostaphylos uva-ursi (L.), Ericaceae.",
    "54489",
    "",
    [
      "CAS 84776-10-3"
    ]
  ],
  [
    "ing-cosing-85232",
    "arctostaphylos-viscida-leaf-extract",
    "Arctostaphylos Viscida Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Arctostaphylos Viscida Leaf Extract is the extract of the leaves of Arctostaphylos viscida, Ericaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85232 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Arctostaphylos Viscida Leaf Extract is the extract of the leaves of Arctostaphylos viscida, Ericaceae.",
    "85232",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86375",
    "arenaria-kansuensis-leaf-root-stem-extract",
    "Arenaria Kansuensis Leaf/Root/Stem Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Arenaria Kansuensis Leaf/Root/Stem Extract is the extract of the leaves, roots and stems of Arenaria kansuensis, Caryophyllaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86375 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Arenaria Kansuensis Leaf/Root/Stem Extract is the extract of the leaves, roots and stems of Arenaria kansuensis, Caryophyllaceae.",
    "86375",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-31980",
    "argilla",
    "Argilla",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Abrasive, Bulking",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Bulking. (Naturally occuring substances. Smectite group minerals).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #31980 • CAS 12199-37-0 • EC 235-374-6. Chức năng công bố: Abrasive, Bulking. Mô tả kỹ thuật: Naturally occuring substances. Smectite group minerals.",
    "31980",
    "",
    [
      "CAS 12199-37-0"
    ]
  ],
  [
    "ing-cosing-31985",
    "arginine-hcl",
    "Arginine Hcl",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (L-Arginine hydrochloride).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #31985 • CAS 1119-34-2 • EC 214-275-1. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: L-Arginine hydrochloride.",
    "31985",
    "",
    [
      "CAS 1119-34-2"
    ]
  ],
  [
    "ing-cosing-74320",
    "arginine-pca",
    "Arginine PCA",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (5-oxo-L-proline, compound with L-arginine (1:1)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74320 • CAS 56265-06-6 / 64855-91-0 • EC 260-081-5 / 265-253-3. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: 5-oxo-L-proline, compound with L-arginine (1:1).",
    "74320",
    "",
    [
      "CAS 56265-06-6 / 64855-91-0"
    ]
  ],
  [
    "ing-cosing-54501",
    "argon",
    "Argon",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Argon).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54501 • CAS 7440-37-1 • EC 231-147-0. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Argon.",
    "54501",
    "",
    [
      "CAS 7440-37-1"
    ]
  ],
  [
    "ing-cosing-87244",
    "aristotelia-chilensis-fruit-juice",
    "Aristotelia Chilensis Fruit Juice",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Aristotelia Chilensis Fruit Juice is the juice expressed from the fruit of Aristotelia chilensis, Elaeocarpaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87244 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Aristotelia Chilensis Fruit Juice is the juice expressed from the fruit of Aristotelia chilensis, Elaeocarpaceae.",
    "87244",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-74322",
    "arnica-montana-flower-extract",
    "Arnica Montana Flower Extract",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Arnica Montana Flower Extract is an extract of the dried flower heads of the arnica, Arnica montana L., Asteraceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74322 • CAS 68990-11-4 • EC 273-579-2. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Arnica Montana Flower Extract is an extract of the dried flower heads of the arnica, Arnica montana L., Asteraceae.",
    "74322",
    "",
    [
      "CAS 68990-11-4"
    ]
  ],
  [
    "ing-cosing-88571",
    "artemisia-glacialis-extract",
    "Artemisia Glacialis Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Artemisia Glacialis Extract is the extract obtained from the whole plant Artemisia glacialis, Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88571 • CAS 89957-61-9 • EC 289-580-6. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Artemisia Glacialis Extract is the extract obtained from the whole plant Artemisia glacialis, Asteraceae.",
    "88571",
    "",
    [
      "CAS 89957-61-9"
    ]
  ],
  [
    "ing-cosing-83819",
    "artemisia-maritima-extract",
    "Artemisia Maritima Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Artemisia Maritima Extract is the extract of the whole plant of the Sea Wormwood, Artemisia maritima L., Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83819 • CAS 89957-63-1 • EC 289-582-7. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Artemisia Maritima Extract is the extract of the whole plant of the Sea Wormwood, Artemisia maritima L., Asteraceae.",
    "83819",
    "",
    [
      "CAS 89957-63-1"
    ]
  ],
  [
    "ing-cosing-98112",
    "artemisia-princeps-leaf-stem-twig-extract",
    "Artemisia Princeps Leaf/Stem/Twig Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Artemisia Princeps Leaf/Stem/Twig Extract is the extract of the leaves, stems and twigs of Artemisia princeps).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #98112 • CAS 223747-95-3 (generic). Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Artemisia Princeps Leaf/Stem/Twig Extract is the extract of the leaves, stems and twigs of Artemisia princeps..",
    "98112",
    "",
    [
      "CAS 223747-95-3 (generic)"
    ]
  ],
  [
    "ing-cosing-91677",
    "artemisia-princeps-leaf-triticum-vulgare-bran-extract",
    "Artemisia Princeps Leaf/Triticum Vulgare Bran Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Anti-Sebum, Antimicrobial",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Sebum, Antimicrobial. (Artemisia Princeps Leaf/Triticum Vulgare (Wheat) Bran Extract is the extract of the leaves of Artemisia princeps and the bran of Triticum vu).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #91677 • CAS 223747-95-3. Chức năng công bố: Anti-Sebum, Antimicrobial. Mô tả kỹ thuật: Artemisia Princeps Leaf/Triticum Vulgare (Wheat) Bran Extract is the extract of the leaves of Artemisia princeps and the bran of Triticum vulgare..",
    "91677",
    "",
    [
      "CAS 223747-95-3"
    ]
  ],
  [
    "ing-cosing-97691",
    "artepillin-c",
    "Artepillin C",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (2-Propenoic acid, 3-[4-hydroxy-3,5-bis(3-methyl-2-buten-1-yl)phenyl]-, (2E)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #97691 • CAS 72944-19-5. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: 2-Propenoic acid, 3-[4-hydroxy-3,5-bis(3-methyl-2-buten-1-yl)phenyl]-, (2E)-.",
    "97691",
    "",
    [
      "CAS 72944-19-5"
    ]
  ],
  [
    "ing-cosing-85299",
    "artocarpus-heterophyllus-seed-extract",
    "Artocarpus Heterophyllus Seed Extract",
    "Thành phần điều hòa da (CosIng)",
    "Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bleaching. (Artocarpus Heterophyllus Seed Extract is the extract of the seeds of Artocarpus heterophyllus, Moraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85299 • CAS 93333-78-9 • EC 297-047-4. Chức năng công bố: Bleaching. Mô tả kỹ thuật: Artocarpus Heterophyllus Seed Extract is the extract of the seeds of Artocarpus heterophyllus, Moraceae.",
    "85299",
    "",
    [
      "CAS 93333-78-9"
    ]
  ],
  [
    "ing-cosing-85300",
    "artocarpus-lakoocha-wood-extract",
    "Artocarpus Lakoocha Wood Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Artocarpus Lakoocha Wood Extract is the extract of the wood of Artocarpus lakoocha, Moraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85300 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Artocarpus Lakoocha Wood Extract is the extract of the wood of Artocarpus lakoocha, Moraceae.",
    "85300",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82852",
    "asarum-heterotropoides-extract",
    "Asarum Heterotropoides Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Anti-Seborrheic, Antimicrobial",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Antimicrobial. (Asarum Heterotropoides Extract is the extract of the whole plant, Asarum heterotropoides, Aristolochiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82852 • CAS - • EC -. Chức năng công bố: Anti-Seborrheic, Antimicrobial. Mô tả kỹ thuật: Asarum Heterotropoides Extract is the extract of the whole plant, Asarum heterotropoides, Aristolochiaceae.",
    "82852",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-96617",
    "ascophyllum-nodosum-fucus-vesiculosus-extract",
    "Ascophyllum Nodosum/Fucus Vesiculosus Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Ascophyllum Nodosum/Fucus Vesiculosus Extract is the extract of the algae, Ascophyllum nodosum and Fucus vesiculosus).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96617 • CAS 84696-13-9,84775-78-0 • EC 283-633-7 (I),283-907-6 (I). Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Ascophyllum Nodosum/Fucus Vesiculosus Extract is the extract of the algae, Ascophyllum nodosum and Fucus vesiculosus..",
    "96617",
    "",
    [
      "CAS 84696-13-9,84775-78-0"
    ]
  ],
  [
    "ing-cosing-32005",
    "ascorbyl-dipalmitate",
    "Ascorbyl Dipalmitate",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Antioxidant",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (L-Ascorbic acid, dihexadecanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32005 • CAS 28474-90-0 • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: L-Ascorbic acid, dihexadecanoate.",
    "32005",
    "",
    [
      "CAS 28474-90-0"
    ]
  ],
  [
    "ing-cosing-54531",
    "ascorbyl-glucoside",
    "Ascorbyl Glucoside",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Antioxidant",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (2-O-alpha-D-Glucopyranosyl-L-ascorbic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54531 • CAS 129499-78-1 • EC 425-980-0. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 2-O-alpha-D-Glucopyranosyl-L-ascorbic acid.",
    "54531",
    "",
    [
      "CAS 129499-78-1"
    ]
  ],
  [
    "ing-cosing-86912",
    "ascorbyl-lactoside",
    "Ascorbyl Lactoside",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Antioxidant, Bleaching",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (Ascorbyl Lactoside is the product obtained by the condensation of ascorbic acid with lactose).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86912 • CAS - • EC -. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: Ascorbyl Lactoside is the product obtained by the condensation of ascorbic acid with lactose.",
    "86912",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54532",
    "ascorbyl-linoleate",
    "Ascorbyl Linoleate",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Antioxidant, Bleaching",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (6-L-Ascorbyl 9-(Z),12-(Z)-octadecadienoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54532 • CAS 121869-32-7. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: 6-L-Ascorbyl 9-(Z),12-(Z)-octadecadienoate.",
    "54532",
    "",
    [
      "CAS 121869-32-7"
    ]
  ],
  [
    "ing-cosing-93655",
    "ascorbyl-methoxycinnamate",
    "Ascorbyl Methoxycinnamate",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Antioxidant, Skin Conditioning",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (L-Ascorbic acid, 6-[(2E)-3-(4-methoxyphenyl)-2-propenoate]).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93655 • CAS 1198294-97-1. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: L-Ascorbic acid, 6-[(2E)-3-(4-methoxyphenyl)-2-propenoate].",
    "93655",
    "",
    [
      "CAS 1198294-97-1"
    ]
  ],
  [
    "ing-cosing-74331",
    "ascorbyl-methylsilanol-pectinate",
    "Ascorbyl Methylsilanol Pectinate",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Antioxidant, Viscosity Controlling",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Viscosity Controlling. (L-Ascorbic acid, reaction products with methylsilanetriol and pectin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74331 • CAS 227200-22-8 • EC -. Chức năng công bố: Antioxidant, Viscosity Controlling. Mô tả kỹ thuật: L-Ascorbic acid, reaction products with methylsilanetriol and pectin.",
    "74331",
    "",
    [
      "CAS 227200-22-8"
    ]
  ],
  [
    "ing-cosing-89221",
    "ascorbyl-nicotinate",
    "Ascorbyl Nicotinate",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Humectant, Skin Conditioning",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Ascorbyl Nicotinate is the ester of Ascorbic Acid and Nicotinic Acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89221 • CAS 81489-64-7. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Ascorbyl Nicotinate is the ester of Ascorbic Acid and Nicotinic Acid..",
    "89221",
    "",
    [
      "CAS 81489-64-7"
    ]
  ],
  [
    "ing-cosing-32007",
    "ascorbyl-palmitate",
    "Ascorbyl Palmitate",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Antioxidant, Fragrance",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Fragrance. (6-O-Palmitoylascorbic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32007 • CAS 137-66-6 • EC 205-305-4. Chức năng công bố: Antioxidant, Fragrance. Mô tả kỹ thuật: 6-O-Palmitoylascorbic acid.",
    "32007",
    "",
    [
      "CAS 137-66-6"
    ]
  ],
  [
    "ing-cosing-83547",
    "ascorbyl-phosphate-succinoyl-pentapeptide-12",
    "Ascorbyl Phosphate Succinoyl Pentapeptide-12",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Antioxidant",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Lysine, serine pentapeptide, N-[4-(2-hydroxy-1-(4-hydroxy-2-oxo-3-phosphonooxy-2,5-dihydrofuran-5-yl)ethoxy)-1,4-dioxobutyl]-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83547 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Lysine, serine pentapeptide, N-[4-(2-hydroxy-1-(4-hydroxy-2-oxo-3-phosphonooxy-2,5-dihydrofuran-5-yl)ethoxy)-1,4-dioxobutyl]-.",
    "83547",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86133",
    "ascorbyl-retinoate",
    "Ascorbyl Retinoate",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Antioxidant",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Ascorbyl Retinoate is the product obtained by the reaction of Retinoic Acid and Ascorbic Acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86133 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Ascorbyl Retinoate is the product obtained by the reaction of Retinoic Acid and Ascorbic Acid.",
    "86133",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-32008",
    "ascorbyl-stearate",
    "Ascorbyl Stearate",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Antioxidant",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. ((Stearoyloxy)-L-ascorbic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32008 • CAS 25395-66-8 • EC 246-944-9. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: (Stearoyloxy)-L-ascorbic acid.",
    "32008",
    "",
    [
      "CAS 25395-66-8"
    ]
  ],
  [
    "ing-cosing-54533",
    "ascorbyl-tetraisopalmitate",
    "Ascorbyl Tetraisopalmitate",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Antioxidant, Skin Conditioning - Emollient",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning - Emollient. (L-ascorbic acid, tetraisohexadecanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54533 • CAS 161436-56-2, 183476-82-6. Chức năng công bố: Antioxidant, Skin Conditioning - Emollient. Mô tả kỹ thuật: L-ascorbic acid, tetraisohexadecanoate.",
    "54533",
    "",
    [
      "CAS 161436-56-2, 183476-82-6"
    ]
  ],
  [
    "ing-cosing-54540",
    "asparagus-lucidus-root-extract",
    "Asparagus Lucidus Root Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Asparagus Lucidus Root Extract is the extract of the roots of the Chinese Sparrow, Asparagus lucidus, Asparagaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54540 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Asparagus Lucidus Root Extract is the extract of the roots of the Chinese Sparrow, Asparagus lucidus, Asparagaceae.",
    "54540",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-87246",
    "aspergillus-buckwheat-ferment-extract",
    "Aspergillus/Buckwheat Ferment Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Aspergillus/Buckwheat Ferment Extract is the extract of the product obtained by the fermentation of Buckwheat, Polygonum fagopyrum L., Polyg).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87246 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Aspergillus/Buckwheat Ferment Extract is the extract of the product obtained by the fermentation of Buckwheat, Polygonum fagopyrum L., Polygonaceae by.",
    "87246",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88480",
    "aspergillus-camellia-sinensis-leaf-extract-ferment-filtrate",
    "Aspergillus/Camellia Sinensis Leaf Extract Ferment Filtrate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Aspergillus/Camellia Sinensis Leaf Extract Ferment Filtrate is a filtrate of the product obtained by the fermentation of Camellia Sinensis L).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88480 • CAS - • EC -. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Aspergillus/Camellia Sinensis Leaf Extract Ferment Filtrate is a filtrate of the product obtained by the fermentation of Camellia Sinensis Leaf Extrac.",
    "88480",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-87247",
    "aspergillus-camellia-sinensis-leaf-ferment-extract",
    "Aspergillus/Camellia Sinensis Leaf Ferment Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Aspergillus/Camellia Sinensis Leaf Ferment Extract is the extract of the product obtained by the fermentation of the leaves of Camellia sine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87247 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Aspergillus/Camellia Sinensis Leaf Ferment Extract is the extract of the product obtained by the fermentation of the leaves of Camellia sinensis (L.),.",
    "87247",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-87021",
    "aspergillus-rice-ferment",
    "Aspergillus/Rice Ferment",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Aspergillus/Rice Ferment is the product obtained by the fermentation of rice by the microorganism, Aspergillus).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87021 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Aspergillus/Rice Ferment is the product obtained by the fermentation of rice by the microorganism, Aspergillus.",
    "87021",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85786",
    "aspergillus-rice-ferment-extract",
    "Aspergillus/Rice Ferment Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Aspergillus/Rice Ferment Extract is the extract of the product obtained by the fermentation Oryza sativa (rice) by the microorganism, Asperg).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85786 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Aspergillus/Rice Ferment Extract is the extract of the product obtained by the fermentation Oryza sativa (rice) by the microorganism, Aspergillus.",
    "85786",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83929",
    "aspergillus-saccharomyces-barley-ferment-extract-filtrate",
    "Aspergillus/Saccharomyces/Barley Ferment Extract Filtrate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Aspergillus/Saccharomyces/Barley Ferment Extract Filtrate is a filtrate of the extract of the product obtained by the fermentation of Hordeu).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83929 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Aspergillus/Saccharomyces/Barley Ferment Extract Filtrate is a filtrate of the extract of the product obtained by the fermentation of Hordeum vulgare .",
    "83929",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82326",
    "aspergillus-saccharomyces-ipomoea-batatas-root-ferment-filtrate",
    "Aspergillus/Saccharomyces/Ipomoea Batatas Root Ferment Filtrate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Aspergillus/Saccharomyes/Ipomoea Batatas Root Ferment Filtrate is a filtrate of the fermentation product of the roots of Ipomoea batatas by).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82326 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Aspergillus/Saccharomyes/Ipomoea Batatas Root Ferment Filtrate is a filtrate of the fermentation product of the roots of Ipomoea batatas by the microo.",
    "82326",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83928",
    "aspergillus-saccharomyces-rice-ferment-extract-filtrate",
    "Aspergillus/Saccharomyces/Rice Ferment Extract Filtrate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Aspergillus/Saccharomyces/Rice Ferment Extract Filtrate is a filtrate of the extract obtained from the fermentation of Oryza sativa (rice) b).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83928 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Aspergillus/Saccharomyces/Rice Ferment Extract Filtrate is a filtrate of the extract obtained from the fermentation of Oryza sativa (rice) by the micr.",
    "83928",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54622",
    "aspergillus-saccharomyces-rice-ferment-filtrate",
    "Aspergillus/Saccharomyces/Rice Ferment Filtrate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Aspergillus/Saccharomyces/Rice Ferment Filtrate is a filtrate of the fermentation product of rice by the microorganisms, Aspergillus and Sac).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54622 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Aspergillus/Saccharomyces/Rice Ferment Filtrate is a filtrate of the fermentation product of rice by the microorganisms, Aspergillus and Saccharomyces.",
    "54622",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-87249",
    "aspergillus-saccharomyces-rice-lees-ferment-filtrate",
    "Aspergillus/Saccharomyces/Rice Lees Ferment Filtrate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Aspergillus/Saccharomyces/Rice Lees Ferment Filtrate is a filtrate of the fermentation product of rice lees by the microorganisms, Aspergill).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87249 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Aspergillus/Saccharomyces/Rice Lees Ferment Filtrate is a filtrate of the fermentation product of rice lees by the microorganisms, Aspergillus and Sac.",
    "87249",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88482",
    "aspergillus-saccharomyces-tetragenococcus-rice-ferment-filtrate",
    "Aspergillus/Saccharomyces/Tetragenococcus/Rice Ferment Filtrate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Aspergillus/Saccharomyces/Tetragenococcus/Rice Ferment Filtrate is a filtrate of the product obtained by the fermentation of Oryza sativa by).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88482 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Aspergillus/Saccharomyces/Tetragenococcus/Rice Ferment Filtrate is a filtrate of the product obtained by the fermentation of Oryza sativa by the micro.",
    "88482",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86363",
    "aspergillus-saccharum-officinarum-stem-extract-ferment-filtrate",
    "Aspergillus/Saccharum Officinarum Stem Extract Ferment Filtrate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Aspergillus/Saccharum Officinarum Stem Extract Ferment Filtrate is a filtrate of the product obtained by the fermentation of an extract of t).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86363 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Aspergillus/Saccharum Officinarum Stem Extract Ferment Filtrate is a filtrate of the product obtained by the fermentation of an extract of the stems o.",
    "86363",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-84085",
    "aster-glehnii-extract",
    "Aster Glehnii Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Aster Glehnii Extract is the extract of the whole plant of Aster glehnii, Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84085 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Aster Glehnii Extract is the extract of the whole plant of Aster glehnii, Asteraceae.",
    "84085",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85892",
    "astilbe-chinensis-root-extract",
    "Astilbe Chinensis Root Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Astilbe Chinensis Root Extract is the extract of the roots of Astilbe chinensis, Saxifragaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85892 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Astilbe Chinensis Root Extract is the extract of the roots of Astilbe chinensis, Saxifragaceae.",
    "85892",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-98628",
    "astragalin",
    "Astragalin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning - Miscellaneous",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning - Miscellaneous. (Astragalin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #98628 • CAS 480-10-4 • EC 610-400-2. Chức năng công bố: Antioxidant, Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Astragalin.",
    "98628",
    "",
    [
      "CAS 480-10-4"
    ]
  ],
  [
    "ing-cosing-96440",
    "astragalus-membranaceus-extract",
    "Astragalus Membranaceus Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Astragalus Membranaceus Extract is the extract of the whole plant Astragalus membranaceus, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96440 • CAS 94166-93-5 • EC 303-391-9 (I). Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Astragalus Membranaceus Extract is the extract of the whole plant Astragalus membranaceus, Fabaceae..",
    "96440",
    "",
    [
      "CAS 94166-93-5"
    ]
  ],
  [
    "ing-cosing-74458",
    "atelocollagen",
    "Atelocollagen",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Atelocollagen is the protein obtained when the telopeptides are enzymatically removed from collagen).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74458 • CAS 9007-34-5 • EC 232-697-4. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Atelocollagen is the protein obtained when the telopeptides are enzymatically removed from collagen.",
    "74458",
    "",
    [
      "CAS 9007-34-5"
    ]
  ],
  [
    "ing-cosing-88151",
    "aureobasidium-pullulans-sucrose-ferment-filtrate-extract",
    "Aureobasidium Pullulans/Sucrose Ferment Filtrate Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Aureobasidium Pullulans/Sucrose Ferment Filtrate Extract is the extract of a filtrate of the product obtained by the fermentation of sucrose).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88151 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Aureobasidium Pullulans/Sucrose Ferment Filtrate Extract is the extract of a filtrate of the product obtained by the fermentation of sucrose by Aureob.",
    "88151",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82196",
    "auricularia-polytricha-fruiting-body-extract",
    "Auricularia Polytricha Fruiting Body Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Auricularia Polytricha Fruiting Body Extract is the extract of the fruiting body of the Mushroom, Auricularia polytricha).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82196 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Auricularia Polytricha Fruiting Body Extract is the extract of the fruiting body of the Mushroom, Auricularia polytricha.",
    "82196",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-74463",
    "avena-sativa-kernel-extract",
    "Avena Sativa Kernel Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Abrasive, Antioxidant",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Antioxidant. (Avena Sativa Kernel Extract is an extract of the kernels of the Oat, Avena sativa L., Poaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74463 • CAS 84012-26-0 • EC 281-672-4. Chức năng công bố: Abrasive, Antioxidant. Mô tả kỹ thuật: Avena Sativa Kernel Extract is an extract of the kernels of the Oat, Avena sativa L., Poaceae.",
    "74463",
    "",
    [
      "CAS 84012-26-0"
    ]
  ],
  [
    "ing-cosing-54649",
    "avena-sativa-kernel-flour",
    "Avena Sativa Kernel Flour",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Abrasive, Absorbent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Absorbent. (Avena Sativa Kernel Flour is is the powder obtained by the fine grinding of the kernels of the Oat, Avena sativa L., Poaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54649 • CAS 134134-86-4 / 84012-26-0 • EC - / 281-672-4. Chức năng công bố: Abrasive, Absorbent. Mô tả kỹ thuật: Avena Sativa Kernel Flour is is the powder obtained by the fine grinding of the kernels of the Oat, Avena sativa L., Poaceae.",
    "54649",
    "",
    [
      "CAS 134134-86-4 / 84012-26-0"
    ]
  ],
  [
    "ing-cosing-32035",
    "avena-sativa-meal-extract",
    "Avena Sativa Meal Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Soothing",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Soothing. (Avena Sativa Meal Extract is an extract of the meal of the Oat, Avena sativa L., Poaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32035 • CAS 84012-26-0 • EC 281-672-4. Chức năng công bố: Soothing. Mô tả kỹ thuật: Avena Sativa Meal Extract is an extract of the meal of the Oat, Avena sativa L., Poaceae.",
    "32035",
    "",
    [
      "CAS 84012-26-0"
    ]
  ],
  [
    "ing-cosing-91881",
    "avenanthramides",
    "Avenanthramides",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Benzoic acid, 2-[[(2E)-3-(3,4-dihydroxyphenyl)-1-oxo-2-propen-1-yl]amino]-5-hydroxy-,Benzoic acid, 5-hydroxy-2-[[(2E,4E)-5-(4-hydroxyphenyl)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #91881 • CAS 108605-69-2,108605-70-5,116764-15-9,172549-38-1. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Benzoic acid, 2-[[(2E)-3-(3,4-dihydroxyphenyl)-1-oxo-2-propen-1-yl]amino]-5-hydroxy-,Benzoic acid, 5-hydroxy-2-[[(2E,4E)-5-(4-hydroxyphenyl)-1-oxo-2,4.",
    "91881",
    "",
    []
  ],
  [
    "ing-cosing-54779",
    "averrhoa-carambola-leaf-extract",
    "Averrhoa Carambola Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Averrhoa Carambola Leaf Extract is an extract of the leaves of Averrhoa carambola L., Oxalidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54779 • CAS 97675-54-2 • EC 307-626-6. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Averrhoa Carambola Leaf Extract is an extract of the leaves of Averrhoa carambola L., Oxalidaceae.",
    "54779",
    "",
    [
      "CAS 97675-54-2"
    ]
  ],
  [
    "ing-cosing-32040",
    "avocadamide-dea",
    "Avocadamide DEA",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Emulsion Stabilising, Surfactant - Cleansing",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Surfactant - Cleansing. (Avocado amides, N,N-bis(2-hydroxyethyl)-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #32040 • CAS 124046-21-5 • EC - • Annex III/60. Chức năng công bố: Emulsion Stabilising, Surfactant - Cleansing. Mô tả kỹ thuật: Avocado amides, N,N-bis(2-hydroxyethyl)-.",
    "32040",
    "III/60",
    [
      "CAS 124046-21-5"
    ]
  ],
  [
    "ing-cosing-82613",
    "avocadamide-dipa",
    "Avocadamide Dipa",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying.",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #82613 • CAS - • EC - • Annex III/60. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying.",
    "82613",
    "III/60",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-74540",
    "azulene",
    "Azulene",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning, Soothing",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Soothing. (Bicyclo[5.3.0]decapentaene).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74540 • CAS 275-51-4 • EC 205-993-6. Chức năng công bố: Skin Conditioning, Soothing. Mô tả kỹ thuật: Bicyclo[5.3.0]decapentaene.",
    "74540",
    "",
    [
      "CAS 275-51-4"
    ]
  ],
  [
    "ing-cosing-83533",
    "babassu-oil-glycereth-8-esters",
    "Babassu Oil Glycereth-8 Esters",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Babassu Oil Glycereth-8 Esters is the product obtained by the transesterificaton of Orbignya Oleifera (Babassu) Seed Oil and glycereth-8).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #83533 • CAS - • EC -. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Babassu Oil Glycereth-8 Esters is the product obtained by the transesterificaton of Orbignya Oleifera (Babassu) Seed Oil and glycereth-8.",
    "83533",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-32048",
    "babassuamide-dea",
    "Babassuamide DEA",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning, Surfactant - Cleansing",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Surfactant - Cleansing. (Babassu amides, N,N-bis(2-hydroxyethyl)-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #32048 • CAS 124046-24-8 • EC - • Annex III/60. Chức năng công bố: Hair Conditioning, Surfactant - Cleansing. Mô tả kỹ thuật: Babassu amides, N,N-bis(2-hydroxyethyl)-.",
    "32048",
    "III/60",
    [
      "CAS 124046-24-8"
    ]
  ],
  [
    "ing-cosing-54786",
    "babassuamide-mea",
    "Babassuamide MEA",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning, Surfactant - Cleansing",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Surfactant - Cleansing. (Babassuoyl Monoethanolamine).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #54786 • Annex III/61. Chức năng công bố: Hair Conditioning, Surfactant - Cleansing. Mô tả kỹ thuật: Babassuoyl Monoethanolamine.",
    "54786",
    "III/61",
    []
  ],
  [
    "ing-cosing-86125",
    "bacillus-diospyros-kaki-leaf-soybean-ferment-extract-filtrate",
    "Bacillus/Diospyros Kaki Leaf/Soybean Ferment Extract Filtrate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Bacillus/Diospyros Kaki Leaf/Soybean Ferment Extract Filtrate is a filtrate of the extract of the product obtained by the fermentation of Di).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86125 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Bacillus/Diospyros Kaki Leaf/Soybean Ferment Extract Filtrate is a filtrate of the extract of the product obtained by the fermentation of Diospyros ka.",
    "86125",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88660",
    "bacillus-hippophae-rhamnoides-fruit-ferment-extract",
    "Bacillus/Hippophae Rhamnoides Fruit Ferment Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antimicrobial, Antioxidant",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Bacillus/Hippophae Rhamnoides Fruit Ferment Extract is the extract of the product obtained by the fermentation of the fruit of Hippophae rha).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88660 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Bacillus/Hippophae Rhamnoides Fruit Ferment Extract is the extract of the product obtained by the fermentation of the fruit of Hippophae rhamnoides by.",
    "88660",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86161",
    "bacillus-houttuynia-cordata-leaf-soybean-ferment-filtrate",
    "Bacillus/Houttuynia Cordata Leaf/Soybean Ferment Filtrate",
    "Thành phần điều hòa da (CosIng)",
    "Bleaching, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bleaching, Hair Conditioning. (Bacillus/Houttuynia Cordata Leaf/Soybean Ferment Filtrate is a filtrate of the product obtained by the fermentation of the leaves of Houttuy).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86161 • CAS - • EC -. Chức năng công bố: Bleaching, Hair Conditioning. Mô tả kỹ thuật: Bacillus/Houttuynia Cordata Leaf/Soybean Ferment Filtrate is a filtrate of the product obtained by the fermentation of the leaves of Houttuynia cordat.",
    "86161",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88382",
    "bacillus-rose-flower-soybean-ferment-filtrate",
    "Bacillus/Rose Flower/Soybean Ferment Filtrate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Bacillus/Rose Flower/Soybean Ferment Filtrate is filtrate of the product obtained by the fermentation of the flowers of Rosa spp and Glycine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88382 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Bacillus/Rose Flower/Soybean Ferment Filtrate is filtrate of the product obtained by the fermentation of the flowers of Rosa spp and Glycine max by th.",
    "88382",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86779",
    "baicalin",
    "Baicalin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (beta-D-Glucopyranosiduronic acid, 5,6-dihydroxy-4-oxo-2-phenyl-4H-1- benzopyran-7-yl).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86779 • CAS 21967-41-9 / 314041-17-3 (hydrate) • EC - / -. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: beta-D-Glucopyranosiduronic acid, 5,6-dihydroxy-4-oxo-2-phenyl-4H-1- benzopyran-7-yl.",
    "86779",
    "",
    [
      "CAS 21967-41-9 / 314041-17-3 (hydrate)"
    ]
  ],
  [
    "ing-cosing-54805",
    "bambusa-arundinacea-stem-extract",
    "Bambusa Arundinacea Stem Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Bambusa Arundinacea Stem Extract is an extract of the stems of the Bamboo, Bambusa arundinacea, Poaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54805 • CAS 91771-32-3 • EC 294-922-2. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Bambusa Arundinacea Stem Extract is an extract of the stems of the Bamboo, Bambusa arundinacea, Poaceae.",
    "54805",
    "",
    [
      "CAS 91771-32-3"
    ]
  ],
  [
    "ing-cosing-54808",
    "bambusa-vulgaris-leaf-stem-extract",
    "Bambusa Vulgaris Leaf/Stem Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Oral Care",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Oral Care. (Bambusa Vulgaris Leaf/Stem Extract is an extract of the leaves and stems of the Bamboo, Bambusa vulgaris, Poaceaea).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54808 • CAS 91771-33-4 • EC 294-923-8. Chức năng công bố: Humectant, Oral Care. Mô tả kỹ thuật: Bambusa Vulgaris Leaf/Stem Extract is an extract of the leaves and stems of the Bamboo, Bambusa vulgaris, Poaceaea.",
    "54808",
    "",
    [
      "CAS 91771-33-4"
    ]
  ],
  [
    "ing-cosing-82473",
    "bambusa-vulgaris-shoot-extract",
    "Bambusa Vulgaris Shoot Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Astringent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Bambusa Vulgaris Shoot Extract is the extract of the shoots of bamboo, Bambusa vulgaris, Poaceaea).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82473 • CAS 91771-33-4 • EC 294-923-8. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Bambusa Vulgaris Shoot Extract is the extract of the shoots of bamboo, Bambusa vulgaris, Poaceaea.",
    "82473",
    "",
    [
      "CAS 91771-33-4"
    ]
  ],
  [
    "ing-cosing-54810",
    "bambusa-vulgaris-water",
    "Bambusa Vulgaris Water",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Bambusa Vulgaris Water is an aqueous solution of the stem of distillate obtained from the Bamboo, Bambusa vulgaris, Poaceaea).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54810 • CAS 91771-33-4 • EC 294-923-8. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Bambusa Vulgaris Water is an aqueous solution of the stem of distillate obtained from the Bamboo, Bambusa vulgaris, Poaceaea.",
    "54810",
    "",
    [
      "CAS 91771-33-4"
    ]
  ],
  [
    "ing-cosing-93951",
    "banksia-serrata-seed-oil",
    "Banksia Serrata Seed Oil",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Banksia Serrata Seed Oil is the oil expressed from the seeds of Banksia serrate, Proteaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93951 • CAS 1174274-95-3,1542151-04-1 • EC ,. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Banksia Serrata Seed Oil is the oil expressed from the seeds of Banksia serrate, Proteaceae..",
    "93951",
    "",
    [
      "CAS 1174274-95-3,1542151-04-1"
    ]
  ],
  [
    "ing-cosing-32059",
    "barium-sulfate",
    "Barium Sulfate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Colorant, Opacifying",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Colorant, Opacifying. (Barium sulphate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/122 của EU CosIng.",
    "EU CosIng Ref #32059 • CAS 7727-43-7 • EC 231-784-4 • Annex IV/122. Chức năng công bố: Colorant, Opacifying. Mô tả kỹ thuật: Barium sulphate.",
    "32059",
    "IV/122",
    [
      "CAS 7727-43-7"
    ]
  ],
  [
    "ing-cosing-32060",
    "barium-sulfide",
    "Barium Sulfide",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Depilatory",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Depilatory. (Barium sulphide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/23 (EC 1223/2009).",
    "EU CosIng Ref #32060 • CAS 21109-95-5 • EC 244-214-4 • Annex III/23. Chức năng công bố: Depilatory. Mô tả kỹ thuật: Barium sulphide.",
    "32060",
    "III/23",
    [
      "CAS 21109-95-5"
    ]
  ],
  [
    "ing-cosing-94062",
    "barklya-syringifolia-flower-leaf-extract",
    "Barklya Syringifolia Flower/Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Barklya Syringifolia Flower/Leaf Extract is the extract of the flowers and leaves of Barklya syringifolia, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #94062 • CAS 1417719-27-7. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Barklya Syringifolia Flower/Leaf Extract is the extract of the flowers and leaves of Barklya syringifolia, Fabaceae..",
    "94062",
    "",
    [
      "CAS 1417719-27-7"
    ]
  ],
  [
    "ing-cosing-98571",
    "beetroot-red",
    "Beetroot Red",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Colorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Colorant. (Beetroot Red is a colour additive obtained as an aqueous extract of the roots of red beets and contains betanine as the principal pigment).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/148 của EU CosIng.",
    "EU CosIng Ref #98571 • CAS 7659-95-2; 89957-88-0; 89957-89-1 • EC 231-628-5; 289-609-2; 289-610-8 • Annex IV/148. Chức năng công bố: Colorant. Mô tả kỹ thuật: Beetroot Red is a colour additive obtained as an aqueous extract of the roots of red beets and contains betanine as the principal pigment..",
    "98571",
    "IV/148",
    [
      "CAS 7659-95-2; 89957-88-0; 89957-89-1"
    ]
  ],
  [
    "ing-cosing-32095",
    "behenamide-dea",
    "Behenamide DEA",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Surfactant - Cleansing, Surfactant - Foam Boosting",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Foam Boosting. (Docosanamide, N,N-bis(2-hydroxyethyl)-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #32095 • CAS 70496-39-8 • Annex III/60. Chức năng công bố: Surfactant - Cleansing, Surfactant - Foam Boosting. Mô tả kỹ thuật: Docosanamide, N,N-bis(2-hydroxyethyl)-.",
    "32095",
    "III/60",
    [
      "CAS 70496-39-8"
    ]
  ],
  [
    "ing-cosing-74582",
    "beheneth-30",
    "Beheneth-30",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Surfactant - Cleansing. (Docosanol, ethoxylated, 30 mol EO (average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74582 • CAS 26636-40-8 • EC -. Chức năng công bố: Cleansing, Surfactant - Cleansing. Mô tả kỹ thuật: Docosanol, ethoxylated, 30 mol EO (average molar ratio).",
    "74582",
    "",
    [
      "CAS 26636-40-8"
    ]
  ],
  [
    "ing-cosing-87186",
    "behenoxy-peg-10-dimethicone",
    "Behenoxy PEG-10 Dimethicone",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Viscosity Controlling",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Viscosity Controlling. (Behenoxy PEG-10 Dimethicone is the product obtained by the reaction of Hydrogen Dimethicone with Behenyl Alcohol and PEG-10 allyl ether).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87186 • CAS 1136947-78-8 • EC -. Chức năng công bố: Humectant, Viscosity Controlling. Mô tả kỹ thuật: Behenoxy PEG-10 Dimethicone is the product obtained by the reaction of Hydrogen Dimethicone with Behenyl Alcohol and PEG-10 allyl ether.",
    "87186",
    "",
    [
      "CAS 1136947-78-8"
    ]
  ],
  [
    "ing-cosing-32112",
    "behentrimonium-chloride",
    "Behentrimonium Chloride",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antistatic, Hair Conditioning",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (Docosyltrimethylammonium chloride).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/44 của EU CosIng.",
    "EU CosIng Ref #32112 • CAS 17301-53-0 • EC 241-327-0 • Annex V/44. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: Docosyltrimethylammonium chloride.",
    "32112",
    "V/44",
    [
      "CAS 17301-53-0"
    ]
  ],
  [
    "ing-cosing-74588",
    "behentrimonium-methosulfate",
    "Behentrimonium Methosulfate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Antistatic, Hair Conditioning",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (Docosyltrimethylammonium methyl sulphate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74588 • CAS 81646-13-1 / 241148-21-0 • EC 279-791-1. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: Docosyltrimethylammonium methyl sulphate.",
    "74588",
    "",
    [
      "CAS 81646-13-1 / 241148-21-0"
    ]
  ],
  [
    "ing-cosing-74589",
    "behenyl-alcohol",
    "Behenyl Alcohol",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Binding, Emulsion Stabilising",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Emulsion Stabilising. (Docosan-1-ol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74589 • CAS 661-19-8 • EC 211-546-6. Chức năng công bố: Binding, Emulsion Stabilising. Mô tả kỹ thuật: Docosan-1-ol.",
    "74589",
    "",
    [
      "CAS 661-19-8"
    ]
  ],
  [
    "ing-cosing-32125",
    "bentonite",
    "Bentonite",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Absorbent, Bulking",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Absorbent, Bulking. (Bentonite. A colloidal clay. Consists primarily of montmorillonite (CI 77004)).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/119 của EU CosIng.",
    "EU CosIng Ref #32125 • CAS 1302-78-9 • EC 215-108-5 • Annex IV/119. Chức năng công bố: Absorbent, Bulking. Mô tả kỹ thuật: Bentonite. A colloidal clay. Consists primarily of montmorillonite (CI 77004).",
    "32125",
    "IV/119",
    [
      "CAS 1302-78-9"
    ]
  ],
  [
    "ing-cosing-32127",
    "benzalkonium-bromide",
    "Benzalkonium Bromide",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Antimicrobial, Antistatic",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antistatic. (Benzalkonium Bromide is the mixture of alkylbenzyldimethylammonium bromides that conforms generally to the formula:).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục V/54 III/65 (EC 1223/2009).",
    "EU CosIng Ref #32127 • CAS 91080-29-4 • EC 293-522-5 • Annex V/54 III/65. Chức năng công bố: Antimicrobial, Antistatic. Mô tả kỹ thuật: Benzalkonium Bromide is the mixture of alkylbenzyldimethylammonium bromides that conforms generally to the formula:.",
    "32127",
    "V/54 III/65",
    [
      "CAS 91080-29-4"
    ]
  ],
  [
    "ing-cosing-32129",
    "benzalkonium-chloride",
    "Benzalkonium Chloride",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Antimicrobial, Antistatic",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antistatic. (Benzalkonium Chloride is a mixture of alkylbenzyldimethylammonium chlorides that conforms generally to the formula:).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục V/54 III/65 (EC 1223/2009).",
    "EU CosIng Ref #32129 • CAS 63449-41-2 / 68391-01-5 / 68424-85-1 / 85409-22-9 • EC 264-151-6 / 269-919-4 / 270-325-2 / 287-089-1 • Annex V/54 III/65. Chức năng công bố: Antimicrobial, Antistatic. Mô tả kỹ thuật: Benzalkonium Chloride is a mixture of alkylbenzyldimethylammonium chlorides that conforms generally to the formula:.",
    "32129",
    "V/54 III/65",
    []
  ],
  [
    "ing-cosing-32130",
    "benzalkonium-saccharinate",
    "Benzalkonium Saccharinate",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Antimicrobial, Antistatic",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antistatic. (Benzalkonium Saccharinate is a mixture of alkylbenzyldimethylammonium saccharinates that conforms generally to the formula:).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục V/54 III/65 (EC 1223/2009).",
    "EU CosIng Ref #32130 • CAS 68989-01-5 • EC 273-545-7 • Annex V/54 III/65. Chức năng công bố: Antimicrobial, Antistatic. Mô tả kỹ thuật: Benzalkonium Saccharinate is a mixture of alkylbenzyldimethylammonium saccharinates that conforms generally to the formula:.",
    "32130",
    "V/54 III/65",
    [
      "CAS 68989-01-5"
    ]
  ],
  [
    "ing-cosing-32131",
    "benzalphthalide",
    "Benzalphthalide",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (3-Benzylidenephthalide).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32131 • CAS 575-61-1 • EC 209-388-8. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: 3-Benzylidenephthalide.",
    "32131",
    "",
    [
      "CAS 575-61-1"
    ]
  ],
  [
    "ing-cosing-32132",
    "benzethonium-chloride",
    "Benzethonium Chloride",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antimicrobial, Deodorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Deodorant. (Benzenemethanaminium, N,N-dimethyl-N-[2-[2-[4-(1,1,3,3,-tetramethylbutyl)phenoxy]ethoxy]ethyl]-, chloride).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/53 của EU CosIng.",
    "EU CosIng Ref #32132 • CAS 121-54-0 • EC 204-479-9 • Annex V/53. Chức năng công bố: Antimicrobial, Deodorant. Mô tả kỹ thuật: Benzenemethanaminium, N,N-dimethyl-N-[2-[2-[4-(1,1,3,3,-tetramethylbutyl)phenoxy]ethoxy]ethyl]-, chloride.",
    "32132",
    "V/53",
    [
      "CAS 121-54-0"
    ]
  ],
  [
    "ing-cosing-54847",
    "benzoguanamine",
    "Benzoguanamine",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antioxidant, Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Fragrance. (1,3,5-Triazine-2,4-diamine, 6-Phenyl-).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #54847 • CAS 91-76-9 • EC 202-095-6. Chức năng công bố: Antioxidant, Fragrance. Mô tả kỹ thuật: 1,3,5-Triazine-2,4-diamine, 6-Phenyl-.",
    "54847",
    "",
    [
      "CAS 91-76-9"
    ]
  ],
  [
    "ing-cosing-32134",
    "benzoic-acid",
    "Benzoic Acid",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Fragrance, Ph Adjusters",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Ph Adjusters. (Benzoic acid).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/1 của EU CosIng.",
    "EU CosIng Ref #32134 • CAS 65-85-0 • EC 200-618-2 • Annex V/1. Chức năng công bố: Fragrance, Ph Adjusters. Mô tả kỹ thuật: Benzoic acid.",
    "32134",
    "V/1",
    [
      "CAS 65-85-0"
    ]
  ],
  [
    "ing-cosing-32137",
    "benzophenone-1",
    "Benzophenone-1",
    "Màng lọc chống nắng UV (CosIng)",
    "Light Stabilizer, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Uv Absorber. (2,4-Dihydroxybenzophenone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32137 • CAS 131-56-6 • EC 205-029-4. Chức năng công bố: Light Stabilizer, Uv Absorber. Mô tả kỹ thuật: 2,4-Dihydroxybenzophenone.",
    "32137",
    "",
    [
      "CAS 131-56-6"
    ]
  ],
  [
    "ing-cosing-74469",
    "benzophenone-10",
    "Benzophenone-10",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (2-Hydroxy-4-methoxy-4'-methylbenzophenone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74469 • CAS 1641-17-4 • EC 216-688-2. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: 2-Hydroxy-4-methoxy-4'-methylbenzophenone.",
    "74469",
    "",
    [
      "mexenone",
      "CAS 1641-17-4"
    ]
  ],
  [
    "ing-cosing-32139",
    "benzophenone-11",
    "Benzophenone-11",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (Bis(2,4-dihydroxyphenyl)methanone and bis(2-hydroxy-4-methoxyphenyl)methanone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32139 • CAS 1341-54-4. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: Bis(2,4-dihydroxyphenyl)methanone and bis(2-hydroxy-4-methoxyphenyl)methanone.",
    "32139",
    "",
    [
      "CAS 1341-54-4"
    ]
  ],
  [
    "ing-cosing-32140",
    "benzophenone-12",
    "Benzophenone-12",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (2-Hydroxy-4-octyloxybenzophenone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32140 • CAS 1843-05-6 • EC 217-421-2. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: 2-Hydroxy-4-octyloxybenzophenone.",
    "32140",
    "",
    [
      "octabenzone",
      "CAS 1843-05-6"
    ]
  ],
  [
    "ing-cosing-74472",
    "benzophenone-2",
    "Benzophenone-2",
    "Màng lọc chống nắng UV (CosIng)",
    "Fragrance, Light Stabilizer",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Fragrance, Light Stabilizer. (2,2',4,4'-Tetrahydroxybenzophenone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74472 • CAS 131-55-5 • EC 205-028-9. Chức năng công bố: Fragrance, Light Stabilizer. Mô tả kỹ thuật: 2,2',4,4'-Tetrahydroxybenzophenone.",
    "74472",
    "",
    [
      "CAS 131-55-5"
    ]
  ],
  [
    "ing-cosing-32142",
    "benzophenone-3",
    "Benzophenone-3",
    "Màng lọc chống nắng UV (CosIng)",
    "Light Stabilizer, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Uv Absorber. (2-Hydroxy-4-methoxybenzophenone).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục VI/4 của EU CosIng.",
    "EU CosIng Ref #32142 • CAS 131-57-7 • EC 205-031-5 • Annex VI/4. Chức năng công bố: Light Stabilizer, Uv Absorber. Mô tả kỹ thuật: 2-Hydroxy-4-methoxybenzophenone.",
    "32142",
    "VI/4",
    [
      "oxybenzone",
      "CAS 131-57-7"
    ]
  ],
  [
    "ing-cosing-32143",
    "benzophenone-4",
    "Benzophenone-4",
    "Màng lọc chống nắng UV (CosIng)",
    "Light Stabilizer, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Uv Absorber. (5-Benzoyl-4-hydroxy-2-methoxybenzenesulfonic acid).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục VI/22 của EU CosIng.",
    "EU CosIng Ref #32143 • CAS 4065-45-6 • EC 223-772-2 • Annex VI/22. Chức năng công bố: Light Stabilizer, Uv Absorber. Mô tả kỹ thuật: 5-Benzoyl-4-hydroxy-2-methoxybenzenesulfonic acid.",
    "32143",
    "VI/22",
    [
      "sulisobenzone",
      "CAS 4065-45-6"
    ]
  ],
  [
    "ing-cosing-32144",
    "benzophenone-5",
    "Benzophenone-5",
    "Màng lọc chống nắng UV (CosIng)",
    "Light Stabilizer, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Uv Absorber. (Benzenesulfonic acid, 5-benzoyl-4-hydroxy-2-methoxy-, monosodium salt).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục VI/22 của EU CosIng.",
    "EU CosIng Ref #32144 • CAS 6628-37-1 • EC 613-918-7 • Annex VI/22. Chức năng công bố: Light Stabilizer, Uv Absorber. Mô tả kỹ thuật: Benzenesulfonic acid, 5-benzoyl-4-hydroxy-2-methoxy-, monosodium salt.",
    "32144",
    "VI/22",
    [
      "sulisobenzone sodium",
      "CAS 6628-37-1"
    ]
  ],
  [
    "ing-cosing-74476",
    "benzophenone-6",
    "Benzophenone-6",
    "Màng lọc chống nắng UV (CosIng)",
    "Fragrance, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Fragrance, Uv Absorber. (2,2'-Dihydroxy-4,4'-dimethoxybenzophenone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74476 • CAS 131-54-4 • EC 205-027-3. Chức năng công bố: Fragrance, Uv Absorber. Mô tả kỹ thuật: 2,2'-Dihydroxy-4,4'-dimethoxybenzophenone.",
    "74476",
    "",
    [
      "CAS 131-54-4"
    ]
  ],
  [
    "ing-cosing-32146",
    "benzophenone-7",
    "Benzophenone-7",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (5-Chloro-2-hydroxybenzophenone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32146 • CAS 85-19-8 • EC 201-592-5. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: 5-Chloro-2-hydroxybenzophenone.",
    "32146",
    "",
    [
      "CAS 85-19-8"
    ]
  ],
  [
    "ing-cosing-32147",
    "benzophenone-8",
    "Benzophenone-8",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (2,2'-Dihydroxy-4-methoxybenzophenone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32147 • CAS 131-53-3 • EC 205-026-8. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: 2,2'-Dihydroxy-4-methoxybenzophenone.",
    "32147",
    "",
    [
      "dioxybenzone",
      "CAS 131-53-3"
    ]
  ],
  [
    "ing-cosing-32148",
    "benzophenone-9",
    "Benzophenone-9",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (Disodium 3,3'-carbonylbis[4-hydroxy-6-methoxybenzenesulphonate]).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32148 • CAS 76656-36-5 • EC 278-520-4. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: Disodium 3,3'-carbonylbis[4-hydroxy-6-methoxybenzenesulphonate].",
    "32148",
    "",
    [
      "CAS 76656-36-5"
    ]
  ],
  [
    "ing-cosing-54653",
    "benzotriazolyl-dodecyl-p-cresol",
    "Benzotriazolyl Dodecyl P-cresol",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (Phenol, 2-(2H-Benzotriazol-2-yl)-6-Dodecyl-4-Methyl-, Branched and Linear).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54653 • CAS 125304-04-3. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: Phenol, 2-(2H-Benzotriazol-2-yl)-6-Dodecyl-4-Methyl-, Branched and Linear.",
    "54653",
    "",
    [
      "CAS 125304-04-3"
    ]
  ],
  [
    "ing-cosing-32155",
    "benzyl-cinnamate",
    "Benzyl Cinnamate",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (2-Propenoic acid, 3-phenyl, phenylmethyl ester).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/81 (EC 1223/2009).",
    "EU CosIng Ref #32155 • CAS 103-41-3 • EC 203-109-3 • Annex III/81. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 2-Propenoic acid, 3-phenyl, phenylmethyl ester.",
    "32155",
    "III/81",
    [
      "CAS 103-41-3"
    ]
  ],
  [
    "ing-cosing-32156",
    "benzyl-hyaluronate",
    "Benzyl Hyaluronate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Hyaluronic acid, phenylmethyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32156 • CAS 111744-92-4. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Hyaluronic acid, phenylmethyl ester.",
    "32156",
    "",
    [
      "CAS 111744-92-4"
    ]
  ],
  [
    "ing-cosing-82520",
    "benzyl-pca",
    "Benzyl PCA",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Proline, 5-Oxo-, Phenylmethyl Ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82520 • CAS 60555-57-9 • EC 262-291-2. Chức năng công bố: Humectant. Mô tả kỹ thuật: Proline, 5-Oxo-, Phenylmethyl Ester.",
    "82520",
    "",
    [
      "CAS 60555-57-9"
    ]
  ],
  [
    "ing-cosing-32161",
    "benzylhemiformal",
    "Benzylhemiformal",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Methanol, (phenylmethoxy)-).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/55 của EU CosIng.",
    "EU CosIng Ref #32161 • CAS 14548-60-8 • EC 238-588-8 • Annex V/55. Chức năng công bố: Preservative. Mô tả kỹ thuật: Methanol, (phenylmethoxy)-.",
    "32161",
    "V/55",
    [
      "CAS 14548-60-8"
    ]
  ],
  [
    "ing-cosing-32162",
    "benzylidene-camphor-sulfonic-acid",
    "Benzylidene Camphor Sulfonic Acid",
    "Màng lọc chống nắng UV (CosIng)",
    "Light Stabilizer, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Uv Absorber. (alpha-(2-Oxoborn-3-ylidene)toluene-4 sulphonic acid).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục VI/9 của EU CosIng.",
    "EU CosIng Ref #32162 • CAS 56039-58-8 • EC - • Annex VI/9. Chức năng công bố: Light Stabilizer, Uv Absorber. Mô tả kỹ thuật: alpha-(2-Oxoborn-3-ylidene)toluene-4 sulphonic acid.",
    "32162",
    "VI/9",
    [
      "CAS 56039-58-8"
    ]
  ],
  [
    "ing-cosing-74495",
    "benzylidenecamphor-hydrolyzed-collagen-sulfonamide",
    "Benzylidenecamphor Hydrolyzed Collagen Sulfonamide",
    "Màng lọc chống nắng UV (CosIng)",
    "Hair Conditioning, Skin Protecting",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Protecting. (Collagens, hydrolyzates, [[4-[(4,7,7-trimethyl-3-oxobicyclo-[2.2.1]-hept-2-ylidene)methyl]phenyl]sulphonyl]).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74495 • CAS 222400-12-6 • EC -. Chức năng công bố: Hair Conditioning, Skin Protecting. Mô tả kỹ thuật: Collagens, hydrolyzates, [[4-[(4,7,7-trimethyl-3-oxobicyclo-[2.2.1]-hept-2-ylidene)methyl]phenyl]sulphonyl].",
    "74495",
    "",
    [
      "CAS 222400-12-6"
    ]
  ],
  [
    "ing-cosing-86565",
    "bergamot-grapefruit-orange-tangerine-fruit-ferment-extract",
    "Bergamot/Grapefruit/Orange/Tangerine Fruit Ferment Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Bergamot/Grapefruit/Orange/Tangerine Fruit Ferment Extract is the extract of the product obtained by spontaneous fermentation of the fruits).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86565 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Bergamot/Grapefruit/Orange/Tangerine Fruit Ferment Extract is the extract of the product obtained by spontaneous fermentation of the fruits of Citrus .",
    "86565",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83084",
    "bergenia-crassifolia-root-extract",
    "Bergenia Crassifolia Root Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Bergenia Crassifolia Root Extract is the extract of the roots of Bergenia crassifolia (L.), Saxifragaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83084 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Bergenia Crassifolia Root Extract is the extract of the roots of Bergenia crassifolia (L.), Saxifragaceae.",
    "83084",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54742",
    "beta-vulgaris-root-powder",
    "Beta Vulgaris Root Powder",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Antioxidant, Binding",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Binding. (Beta Vulgaris Root Powder is a powder obtained from the dried, ground roots of the Sugar beet, Beta vulgaris L., Chenopodiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54742 • CAS 89957-89-1 • EC 289-610-8. Chức năng công bố: Antioxidant, Binding. Mô tả kỹ thuật: Beta Vulgaris Root Powder is a powder obtained from the dried, ground roots of the Sugar beet, Beta vulgaris L., Chenopodiaceae.",
    "54742",
    "",
    [
      "CAS 89957-89-1"
    ]
  ],
  [
    "ing-cosing-83603",
    "beta-alanine",
    "Beta-alanine",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (3-Aminopropanoic Acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83603 • CAS 107-95-9 • EC 203-536-5. Chức năng công bố: Humectant. Mô tả kỹ thuật: 3-Aminopropanoic Acid.",
    "83603",
    "",
    [
      "CAS 107-95-9"
    ]
  ],
  [
    "ing-cosing-32173",
    "beta-carotene",
    "Beta-carotene",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Skin Conditioning",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (.beta.,.beta.-carotene).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/111 của EU CosIng.",
    "EU CosIng Ref #32173 • CAS 7235-40-7 • EC 230-636-6 • Annex IV/111. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: .beta.,.beta.-carotene.",
    "32173",
    "IV/111",
    [
      "betacarotene",
      "CAS 7235-40-7"
    ]
  ],
  [
    "ing-cosing-41357",
    "beta-pinenes",
    "Beta-pinenes",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Pin-2(10)-ene; 6,6-Dimethyl-2-methylenebicyclo[3.1.1]heptane; nopinene; pseudopinene).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/130 (EC 1223/2009).",
    "EU CosIng Ref #41357 • CAS 127-91-3 • EC 204-872-5 • Annex III/130. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Pin-2(10)-ene; 6,6-Dimethyl-2-methylenebicyclo[3.1.1]heptane; nopinene; pseudopinene.",
    "41357",
    "III/130",
    [
      "CAS 127-91-3"
    ]
  ],
  [
    "ing-cosing-54751",
    "betula-alba-bark-leaf-extract",
    "Betula Alba Bark/Leaf Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Astringent, Cleansing",
    "soothing",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Astringent, Cleansing. (Betula Alba Bark/Leaf Extract is an extract of the leaves and bark of the Birch, Betula alba L., Betulaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #54751 • CAS 84012-15-7 • EC 281-660-9. Chức năng công bố: Astringent, Cleansing. Mô tả kỹ thuật: Betula Alba Bark/Leaf Extract is an extract of the leaves and bark of the Birch, Betula alba L., Betulaceae.",
    "54751",
    "",
    [
      "CAS 84012-15-7"
    ]
  ],
  [
    "ing-cosing-74523",
    "betula-alba-leaf-extract",
    "Betula Alba Leaf Extract",
    "Hương liệu / Tạo mùi (CosIng)",
    "Astringent, Cleansing",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Astringent, Cleansing. (Betula Alba Leaf Extract is an extract of the leaves of the Birch, Betula alba L., Betulaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74523 • CAS 84012-15-7 • EC 281-660-9. Chức năng công bố: Astringent, Cleansing. Mô tả kỹ thuật: Betula Alba Leaf Extract is an extract of the leaves of the Birch, Betula alba L., Betulaceae.",
    "74523",
    "",
    [
      "CAS 84012-15-7"
    ]
  ],
  [
    "ing-cosing-82897",
    "betula-ermanii-stem-extract",
    "Betula Ermanii Stem Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Anti-Seborrheic, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Antioxidant. (Betula Ermanii Stem Extract is the extract of the stems of Betula ermanii, Betulaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82897 • CAS - • EC -. Chức năng công bố: Anti-Seborrheic, Antioxidant. Mô tả kỹ thuật: Betula Ermanii Stem Extract is the extract of the stems of Betula ermanii, Betulaceae.",
    "82897",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83245",
    "bifida-polysaccharide",
    "Bifida Polysaccharide",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Bifida Polysaccharide is the polysaccharide fraction produced by the fermentation of Bifidobacterium longum).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83245 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Bifida Polysaccharide is the polysaccharide fraction produced by the fermentation of Bifidobacterium longum.",
    "83245",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88305",
    "bifida-panax-ginseng-root-cell-culture-extract-ferment-filtrate",
    "Bifida/Panax Ginseng Root Cell Culture Extract Ferment Filtrate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Bifida/Panax Ginseng Root Cell Culture Extract Ferment Filtrate is a filtrate of the fermentation product of an extract of a culture of the).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88305 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Bifida/Panax Ginseng Root Cell Culture Extract Ferment Filtrate is a filtrate of the fermentation product of an extract of a culture of the root cells.",
    "88305",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-74527",
    "bioflavonoids",
    "Bioflavonoids",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning, Soothing",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Soothing. (Flavonoids, lemon oil).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74527 • CAS 61788-55-4. Chức năng công bố: Skin Conditioning, Soothing. Mô tả kỹ thuật: Flavonoids, lemon oil.",
    "74527",
    "",
    [
      "CAS 61788-55-4"
    ]
  ],
  [
    "ing-cosing-32187",
    "biosaccharide-gum-1",
    "Biosaccharide Gum-1",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Biosaccharide Gum-1 is a fermentation gum derived from sorbitol. It is described as a polymer of α-L-fucose-1|->|3-α- D-galactose-1|->|3-α-D).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32187 • CAS 194237-89-3. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Biosaccharide Gum-1 is a fermentation gum derived from sorbitol. It is described as a polymer of α-L-fucose-1|->|3-α- D-galactose-1|->|3-α-D-galacturo.",
    "32187",
    "",
    [
      "CAS 194237-89-3"
    ]
  ],
  [
    "ing-cosing-82566",
    "biota-orientalis-leaf-extract",
    "Biota Orientalis Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Biota Orientalis Leaf Extract is the extract of the leaves of Biota orientalis).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82566 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Biota Orientalis Leaf Extract is the extract of the leaves of Biota orientalis.",
    "82566",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-32188",
    "biotin",
    "Biotin",
    "Thành phần điều hòa da (CosIng)",
    "Anti-Sebum, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Sebum, Hair Conditioning. (1H-Thieno[3,4-d]imidazole-4-pentanoic acid, hexahydro-2-oxo-, [3aS-(3a.alpha.,4.beta.,6a.alpha.)]-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32188 • CAS 58-85-5 • EC 200-399-3. Chức năng công bố: Anti-Sebum, Hair Conditioning. Mô tả kỹ thuật: 1H-Thieno[3,4-d]imidazole-4-pentanoic acid, hexahydro-2-oxo-, [3aS-(3a.alpha.,4.beta.,6a.alpha.)]-.",
    "32188",
    "",
    [
      "CAS 58-85-5"
    ]
  ],
  [
    "ing-cosing-54772",
    "biotinoyl-tripeptide-1",
    "Biotinoyl Tripeptide-1",
    "Thành phần điều hòa da (CosIng)",
    "Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning. (Biotinoyl Tripeptide-1 is the reaction product of Biotin and Tripeptide-1).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54772 • CAS - • EC -. Chức năng công bố: Hair Conditioning. Mô tả kỹ thuật: Biotinoyl Tripeptide-1 is the reaction product of Biotin and Tripeptide-1.",
    "54772",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-89217",
    "biphenylhydroxamic-acid",
    "Biphenylhydroxamic Acid",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Biphenylhydroxamic Acid is the organic compound).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89217 • CAS 106359-54-0. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Biphenylhydroxamic Acid is the organic compound.",
    "89217",
    "",
    [
      "CAS 106359-54-0"
    ]
  ],
  [
    "ing-cosing-85550",
    "bis-adamantanyl-peg-2300-dicarboxamide",
    "Bis-adamantanyl PEG-2300 Dicarboxamide",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Film Forming, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Humectant.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85550 • CAS - • EC -. Chức năng công bố: Film Forming, Humectant.",
    "85550",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88088",
    "bis-adamantyl-peg-800-dicarboxamide",
    "Bis-adamantyl PEG-800 Dicarboxamide",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Film Forming, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Humectant. (Bis-Adamantyl PEG-800 Dicarboxamide).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88088 • CAS - • EC -. Chức năng công bố: Film Forming, Humectant. Mô tả kỹ thuật: Bis-Adamantyl PEG-800 Dicarboxamide.",
    "88088",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54686",
    "bis-demethoxycurcumin",
    "Bis-demethoxycurcumin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (1,7-bis(4-Hydroxyphenyl)-1,6-heptadiene-3,5-dione).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54686 • CAS 33171-05-0 • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 1,7-bis(4-Hydroxyphenyl)-1,6-heptadiene-3,5-dione.",
    "54686",
    "",
    [
      "CAS 33171-05-0"
    ]
  ],
  [
    "ing-cosing-96563",
    "bis-diaminopyrimidine-oxide-zinc-acetate",
    "Bis-diaminopyrimidine Oxide Zinc Acetate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning. (Bis-Kopexil Zinc Acetate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/24 III/93 (EC 1223/2009).",
    "EU CosIng Ref #96563 • Annex III/24 III/93. Chức năng công bố: Hair Conditioning. Mô tả kỹ thuật: Bis-Kopexil Zinc Acetate.",
    "96563",
    "III/24 III/93",
    []
  ],
  [
    "ing-cosing-83895",
    "bis-ethoxydiglycol-cyclohexane-1-4-dicarboxylate",
    "Bis-ethoxydiglycol Cyclohexane 1,4-Dicarboxylate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Emulsion Stabilising, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Hair Conditioning. (Bis-Ethoxydiglycol Cyclohexane Dicarboxylate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83895 • CAS - • EC -. Chức năng công bố: Emulsion Stabilising, Hair Conditioning. Mô tả kỹ thuật: Bis-Ethoxydiglycol Cyclohexane Dicarboxylate.",
    "83895",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85433",
    "bis-ethoxydiglycol-succinate",
    "Bis-ethoxydiglycol Succinate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85433 • CAS 828918-62-3 • EC -. Chức năng công bố: Humectant, Skin Conditioning.",
    "85433",
    "",
    [
      "CAS 828918-62-3"
    ]
  ],
  [
    "ing-cosing-85246",
    "bis-ethylhexyl-hydroxydimethoxy-benzylmalonate",
    "Bis-ethylhexyl Hydroxydimethoxy Benzylmalonate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85246 • CAS 872182-46-2 • EC -. Chức năng công bố: Antioxidant, Skin Conditioning.",
    "85246",
    "",
    [
      "CAS 872182-46-2"
    ]
  ],
  [
    "ing-cosing-87500",
    "bis-glyceryl-ascorbate",
    "Bis-glyceryl Ascorbate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (bis-glyceryl ascorbate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87500 • CAS - • EC -. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: bis-glyceryl ascorbate.",
    "87500",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-94520",
    "bis-hydroxybenzyl-sulfide",
    "Bis-hydroxybenzyl Sulfide",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Bleaching",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (Bis(4-hydroxybenzyl)sulfide,Phenol, 4,4'-[thiobis(methylene)]bis-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #94520 • CAS 38204-93-2. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: Bis(4-hydroxybenzyl)sulfide,Phenol, 4,4'-[thiobis(methylene)]bis-.",
    "94520",
    "",
    [
      "CAS 38204-93-2"
    ]
  ],
  [
    "ing-cosing-54699",
    "bis-isobutyl-peg-14-amodimethicone-copolymer",
    "Bis-isobutyl Peg-14/Amodimethicone Copolymer",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning, Hair Fixing",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Hair Fixing. (Poly(oxy-2-methylbutylenepoly(3-(2-aminoethyl)aminopropyl methyl, dimethyl)silyleneoxy)dimethylsilylene-2-methylbutylenepoly(oxyethylene)) ().",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/186 (EC 1223/2009).",
    "EU CosIng Ref #54699 • CAS - • EC - • Annex III/186. Chức năng công bố: Hair Conditioning, Hair Fixing. Mô tả kỹ thuật: Poly(oxy-2-methylbutylenepoly(3-(2-aminoethyl)aminopropyl methyl, dimethyl)silyleneoxy)dimethylsilylene-2-methylbutylenepoly(oxyethylene)) (14 mol EO .",
    "54699",
    "III/186",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-74953",
    "bis-isobutyl-peg-15-amodimethicone-copolymer",
    "Bis-isobutyl Peg-15/Amodimethicone Copolymer",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning, Hair Waving Or Straightening",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Hair Waving Or Straightening. (Poly(oxy-2-methylbutylenepoly(3-(2-aminoethyl)aminopropyl methyl, dimethyl)silyleneoxy)dimethylsilylene-2-methylbutylenepoly(oxyethylene)) ().",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/186 (EC 1223/2009).",
    "EU CosIng Ref #74953 • Annex III/186. Chức năng công bố: Hair Conditioning, Hair Waving Or Straightening. Mô tả kỹ thuật: Poly(oxy-2-methylbutylenepoly(3-(2-aminoethyl)aminopropyl methyl, dimethyl)silyleneoxy)dimethylsilylene-2-methylbutylenepoly(oxyethylene)) (15 mol EO .",
    "74953",
    "III/186",
    []
  ],
  [
    "ing-cosing-83233",
    "bis-isobutyl-peg-24-ppg-7-dimethicone-copolymer",
    "Bis-isobutyl Peg-24/Ppg-7/Dimethicone Copolymer",
    "Chất hút ẩm / Giữ ẩm da (CosIng) [Cấm EU Annex II]",
    "Film Forming, Humectant",
    "humectant",
    "high",
    0,
    "Công dụng theo EU CosIng: Film Forming, Humectant. (Bis-Isobutyl PEG-24/PPG-7/Dimethicone Copolymer is a block copolymer of polyethylene glycol, polypropylene glycol and Dimethicone containing).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/186 (EC 1223/2009).",
    "EU CosIng Ref #83233 • CAS 158451-77-5 (generic) • EC - • Annex III/186. Chức năng công bố: Film Forming, Humectant. Mô tả kỹ thuật: Bis-Isobutyl PEG-24/PPG-7/Dimethicone Copolymer is a block copolymer of polyethylene glycol, polypropylene glycol and Dimethicone containing an averag.",
    "83233",
    "III/186",
    [
      "CAS 158451-77-5 (generic)"
    ]
  ],
  [
    "ing-cosing-83232",
    "bis-isobutyl-peg-ppg-10-7-dimethicone-copolymer",
    "Bis-isobutyl PEG/Ppg-10/7/Dimethicone Copolymer",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Bis-Isobutyl PEG/PPG-10/7/Dimethicone Copolymer is a random copolymer of polyethylene glycol, polypropylene glycol and Dimethicone containin).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/186 (EC 1223/2009).",
    "EU CosIng Ref #83232 • CAS 158451-77-5 (generic) • EC - • Annex III/186. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Bis-Isobutyl PEG/PPG-10/7/Dimethicone Copolymer is a random copolymer of polyethylene glycol, polypropylene glycol and Dimethicone containing an avera.",
    "83232",
    "III/186",
    [
      "CAS 158451-77-5 (generic)"
    ]
  ],
  [
    "ing-cosing-84177",
    "bis-isobutyl-peg-ppg-20-35-amodimethicone-copolymer",
    "Bis-isobutyl PEG/Ppg-20/35/Amodimethicone Copolymer",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning. (Bis-Isobutyl PEG/PPG-20/35/Amodimethicone Copolymer is a random copolymer of polyethylene glycol, polypropylene glycol and Amodimethicone co).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/186 (EC 1223/2009).",
    "EU CosIng Ref #84177 • CAS - • EC - • Annex III/186. Chức năng công bố: Hair Conditioning. Mô tả kỹ thuật: Bis-Isobutyl PEG/PPG-20/35/Amodimethicone Copolymer is a random copolymer of polyethylene glycol, polypropylene glycol and Amodimethicone containing a.",
    "84177",
    "III/186",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88010",
    "bis-isopropylacetomethyl-benzathine",
    "Bis-isopropylacetomethyl Benzathine",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Glycine, N,N'-1,2-ethanediylbis[N-(phenylmethyl)-, 1,1'-bis(1-methylethyl) ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88010 • CAS 158069-88-6. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Glycine, N,N'-1,2-ethanediylbis[N-(phenylmethyl)-, 1,1'-bis(1-methylethyl) ester.",
    "88010",
    "",
    [
      "CAS 158069-88-6"
    ]
  ],
  [
    "ing-cosing-95738",
    "bis-methane",
    "Bis-methane",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Filter",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Filter. (1-Propanone, 1,1'-(methylene-di-4,1-phenylene)bis[2-hydroxy-2-methyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #95738 • CAS 474510-57-1. Chức năng công bố: Uv Filter. Mô tả kỹ thuật: 1-Propanone, 1,1'-(methylene-di-4,1-phenylene)bis[2-hydroxy-2-methyl-.",
    "95738",
    "",
    [
      "CAS 474510-57-1"
    ]
  ],
  [
    "ing-cosing-54713",
    "bis-peg-18-methyl-ether-dimethyl-silane",
    "BIS-PEG-18 Methyl Ether Dimethyl Silane",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Hair Conditioning, Humectant",
    "humectant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Humectant. (Bis-Peg-18 Methyl Ether Dimethyl Silane is a dimethyl silane ethoxylated methyl diether containing an average of 36 moles of ethylene oxide).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #54713. Chức năng công bố: Hair Conditioning, Humectant. Mô tả kỹ thuật: Bis-Peg-18 Methyl Ether Dimethyl Silane is a dimethyl silane ethoxylated methyl diether containing an average of 36 moles of ethylene oxide.",
    "54713",
    "",
    []
  ],
  [
    "ing-cosing-86479",
    "bis-peg-ppg-15-5-dimethicone",
    "Bis-peg/Ppg-15/5 Dimethicone",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Emulsion Stabilising, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Humectant. (Bis-PEG/PPG-15/5 Dimethicone is Dimethicone end-blocked with the random addition of an average of 15 moles of ethylene oxide and 5 moles of).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86479 • CAS - • EC -. Chức năng công bố: Emulsion Stabilising, Humectant. Mô tả kỹ thuật: Bis-PEG/PPG-15/5 Dimethicone is Dimethicone end-blocked with the random addition of an average of 15 moles of ethylene oxide and 5 moles of propylene .",
    "86479",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88290",
    "bis-retinamido-methylpentane",
    "Bis-retinamido Methylpentane",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antimicrobial, Antioxidant",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88290 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant.",
    "88290",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-90959",
    "bis-retinoyl-gerotine-bis-hydroxysuccinimide",
    "Bis-retinoyl Gerotine Bis-hydroxysuccinimide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Anti-Sebum, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Sebum, Antioxidant. (Retinamide, N,N'-[1,4-butanediylbis(imino-3,1-propanediyl)]bis-, compd. with 1-hydroxy-2,5-pyrrolidinedione (1:2)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #90959 • CAS 666854-47-3. Chức năng công bố: Anti-Sebum, Antioxidant. Mô tả kỹ thuật: Retinamide, N,N'-[1,4-butanediylbis(imino-3,1-propanediyl)]bis-, compd. with 1-hydroxy-2,5-pyrrolidinedione (1:2).",
    "90959",
    "",
    [
      "CAS 666854-47-3"
    ]
  ],
  [
    "ing-cosing-86341",
    "bixa-orellana-seed",
    "Bixa Orellana Seed",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning - Emollient. (Bixa Orellana Seed is the seed of the Annatto, Bixa orellana L., Bixaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86341 • CAS 89957-43-7 • EC 289-561-2. Chức năng công bố: Antioxidant, Skin Conditioning - Emollient. Mô tả kỹ thuật: Bixa Orellana Seed is the seed of the Annatto, Bixa orellana L., Bixaceae.",
    "86341",
    "",
    [
      "CAS 89957-43-7"
    ]
  ],
  [
    "ing-cosing-54725",
    "bixa-orellana-seed-oil",
    "Bixa Orellana Seed Oil",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Bixa Orellana Seed Oil is the oil expressed from the seeds of the Annatto, Bixa orellana L., Bixaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54725 • CAS 89957-43-7 • EC 289-561-2. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Bixa Orellana Seed Oil is the oil expressed from the seeds of the Annatto, Bixa orellana L., Bixaceae.",
    "54725",
    "",
    [
      "CAS 89957-43-7"
    ]
  ],
  [
    "ing-cosing-85765",
    "blechnum-discolor-leaf-extract",
    "Blechnum Discolor Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Blechnum Discolor Leaf Extract is the extract of the leaves of Blechnum discolor, Blechnaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85765 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Blechnum Discolor Leaf Extract is the extract of the leaves of Blechnum discolor, Blechnaceae.",
    "85765",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85772",
    "boesenbergia-pandurata-rhizome-extract",
    "Boesenbergia Pandurata Rhizome Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Anti-Seborrheic, Antimicrobial",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Antimicrobial. (Boesenbergia Pandurata Rhizome Extract is the extract of the rhizomes of Boesenbergia pandurata, Zingiberaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85772 • CAS - • EC -. Chức năng công bố: Anti-Seborrheic, Antimicrobial. Mô tả kỹ thuật: Boesenbergia Pandurata Rhizome Extract is the extract of the rhizomes of Boesenbergia pandurata, Zingiberaceae.",
    "85772",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86103",
    "bombax-costatum-leaf-cell-extract",
    "Bombax Costatum Leaf Cell Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Bombax Costatum Leaf Cell Extract is the extract of a culture of the leaf cells of Bombax costatum, Malvaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86103 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Bombax Costatum Leaf Cell Extract is the extract of a culture of the leaf cells of Bombax costatum, Malvaceae.",
    "86103",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82950",
    "bombax-malabaricum-flower-extract",
    "Bombax Malabaricum Flower Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Bombax Malabaricum Flower Extract is the extract of the flowers of Bombax malabaricum, Malvaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82950 • CAS 93348-63-1 • EC 297-206-8. Chức năng công bố: Humectant. Mô tả kỹ thuật: Bombax Malabaricum Flower Extract is the extract of the flowers of Bombax malabaricum, Malvaceae.",
    "82950",
    "",
    [
      "CAS 93348-63-1"
    ]
  ],
  [
    "ing-cosing-74513",
    "borago-officinalis-seed-oil",
    "Borago Officinalis Seed Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Borago Officinalis Seed Oil is the fixed oil obtained from the seeds of Borago officinalis L., Boraginaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74513 • CAS 225234-12-8. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Borago Officinalis Seed Oil is the fixed oil obtained from the seeds of Borago officinalis L., Boraginaceae.",
    "74513",
    "",
    [
      "CAS 225234-12-8"
    ]
  ],
  [
    "ing-cosing-32209",
    "bornelone",
    "Bornelone",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (3-Penten-2-one, 5-(3,3-dimethylbicyclo[2.2.1]hept-2-ylidene)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32209 • CAS 2226-11-1 • EC 218-757-2. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: 3-Penten-2-one, 5-(3,3-dimethylbicyclo[2.2.1]hept-2-ylidene)-.",
    "32209",
    "",
    [
      "CAS 2226-11-1"
    ]
  ],
  [
    "ing-cosing-74715",
    "boswellia-serrata-gum",
    "Boswellia Serrata Gum",
    "Hương liệu / Tạo mùi (CosIng)",
    "Film Forming, Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Film Forming, Fragrance. (Boswellia Serrata Gum is the bark exudate of the Boswellia serrata, Burseraceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74715 • CAS 97952-72-2 • EC 308-366-6. Chức năng công bố: Film Forming, Fragrance. Mô tả kỹ thuật: Boswellia Serrata Gum is the bark exudate of the Boswellia serrata, Burseraceae.",
    "74715",
    "",
    [
      "CAS 97952-72-2"
    ]
  ],
  [
    "ing-cosing-85584",
    "botrychium-virginianum-extract",
    "Botrychium Virginianum Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Botrychium Virginianum Extract is the extract of the whole plant, Botrychium virginianum (L.), Ophioglossaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85584 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Botrychium Virginianum Extract is the extract of the whole plant, Botrychium virginianum (L.), Ophioglossaceae.",
    "85584",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82362",
    "botrytis-ferment-extract-filtrate",
    "Botrytis Ferment Extract Filtrate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Botrytis Ferment Extract Filtrate is a filtrate of an extract of the product of the fermentation of Botrytis cinerea).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82362 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Botrytis Ferment Extract Filtrate is a filtrate of an extract of the product of the fermentation of Botrytis cinerea.",
    "82362",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-84701",
    "brachychiton-acerifolius-leaf-extract",
    "Brachychiton Acerifolius Leaf Extract",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antioxidant, Flavouring",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Flavouring. (Brachychiton Acerifolius Leaf Extract is the extract obtained from the leaves of Brachychiton acerifolius, Malvaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #84701 • CAS - • EC -. Chức năng công bố: Antioxidant, Flavouring. Mô tả kỹ thuật: Brachychiton Acerifolius Leaf Extract is the extract obtained from the leaves of Brachychiton acerifolius, Malvaceae.",
    "84701",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54951",
    "brassica-campestris-seed-oil",
    "Brassica Campestris Seed Oil",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Brassica Campestris Seed Oil is the oil expressed from the seeds of the rapeseed (Cabbage), Brassica campestris L., Brassicaceae; Rape oil).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54951 • CAS 8002-13-9 / 90989-79-0 • EC 232-299-0 / 292-737-1. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Brassica Campestris Seed Oil is the oil expressed from the seeds of the rapeseed (Cabbage), Brassica campestris L., Brassicaceae; Rape oil.",
    "54951",
    "",
    [
      "CAS 8002-13-9 / 90989-79-0"
    ]
  ],
  [
    "ing-cosing-82404",
    "brassica-campestris-sprout-extract",
    "Brassica Campestris Sprout Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Brassica Campestris Sprout Extract is the extract of the sprouts of the Rapeseed, Brassica campestris L., Brassicaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82404 • CAS 90989-79-0 • EC 292-737-1. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Brassica Campestris Sprout Extract is the extract of the sprouts of the Rapeseed, Brassica campestris L., Brassicaceae.",
    "82404",
    "",
    [
      "CAS 90989-79-0"
    ]
  ],
  [
    "ing-cosing-82405",
    "brassica-napus-sprout-extract",
    "Brassica Napus Sprout Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Brassica Napus Sprout Extract is the extract of the sprouts of Brassica napus L., Brassicaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82405 • CAS 89958-03-2 • EC 289-624-4. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Brassica Napus Sprout Extract is the extract of the sprouts of Brassica napus L., Brassicaceae.",
    "82405",
    "",
    [
      "CAS 89958-03-2"
    ]
  ],
  [
    "ing-cosing-83106",
    "brassica-oleracea-acephala-leaf-extract",
    "Brassica Oleracea Acephala Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Brassica Oleracea Acephala Leaf Extract is the extract of the leaves of Brassica oleracea L., var. acephala, Brassicaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83106 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Brassica Oleracea Acephala Leaf Extract is the extract of the leaves of Brassica oleracea L., var. acephala, Brassicaceae.",
    "83106",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86003",
    "brassocattleya-marcella-koss-leaf-stem-extract",
    "Brassocattleya Marcella Koss Leaf/Stem Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Bleaching, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Bleaching, Skin Conditioning. (Brassocattleya Marcella Koss Leaf/Stem Extract is the extract of the leaves and stems of Brasso-cattleya marcella koss, Orchidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86003 • CAS - • EC -. Chức năng công bố: Bleaching, Skin Conditioning. Mô tả kỹ thuật: Brassocattleya Marcella Koss Leaf/Stem Extract is the extract of the leaves and stems of Brasso-cattleya marcella koss, Orchidaceae.",
    "86003",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54967",
    "bromelain",
    "Bromelain",
    "Thành phần điều hòa da (CosIng)",
    "Keratolytic, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Keratolytic, Skin Conditioning. (Bromelain is a mixture of enzymes found in pineapple juice).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54967 • CAS 9001-00-7 / 37189-34-7 • EC 232-572-4 / 253-384-9. Chức năng công bố: Keratolytic, Skin Conditioning. Mô tả kỹ thuật: Bromelain is a mixture of enzymes found in pineapple juice.",
    "54967",
    "",
    [
      "CAS 9001-00-7 / 37189-34-7"
    ]
  ],
  [
    "ing-cosing-32226",
    "bromochlorophene",
    "Bromochlorophene",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antimicrobial, Deodorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Deodorant. (2,2'-Methylenebis(6-bromo-4-chlorophenol)).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/37 của EU CosIng.",
    "EU CosIng Ref #32226 • CAS 15435-29-7 • EC 239-446-8 • Annex V/37. Chức năng công bố: Antimicrobial, Deodorant. Mô tả kỹ thuật: 2,2'-Methylenebis(6-bromo-4-chlorophenol).",
    "32226",
    "V/37",
    [
      "CAS 15435-29-7"
    ]
  ],
  [
    "ing-cosing-32228",
    "bromocresol-green",
    "Bromocresol Green",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Colorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Colorant. (Phenol, 4,4'-(3H-2,1-benzoxathiol-3-ylidene)bis[2,6-dibromo-3-methyl-,S,S-dioxide).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/152 của EU CosIng.",
    "EU CosIng Ref #32228 • CAS 76-60-8 • EC 200-972-8 • Annex IV/152. Chức năng công bố: Colorant. Mô tả kỹ thuật: Phenol, 4,4'-(3H-2,1-benzoxathiol-3-ylidene)bis[2,6-dibromo-3-methyl-,S,S-dioxide.",
    "32228",
    "IV/152",
    [
      "CAS 76-60-8"
    ]
  ],
  [
    "ing-cosing-82518",
    "bromoethyl-pca",
    "Bromoethyl PCA",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Proline, 5-Oxo-, 2-Bromoethyl Ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82518 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Proline, 5-Oxo-, 2-Bromoethyl Ester.",
    "82518",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88093",
    "bromophenyl-propenaminoethyl-isoquinolinesulfonamide-hcl",
    "Bromophenyl Propenaminoethyl Isoquinolinesulfonamide Hcl",
    "Thành phần điều hòa da (CosIng)",
    "Bleaching, Skin Conditioning - Miscellaneous",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bleaching, Skin Conditioning - Miscellaneous. (Bromophenyl Propenaminoethyl Isoquinolinesulfonamide HCl is the organic compound that conforms to the formula).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88093 • CAS 127243-85-0/910228-02-3 (free base) • EC -/-. Chức năng công bố: Bleaching, Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Bromophenyl Propenaminoethyl Isoquinolinesulfonamide HCl is the organic compound that conforms to the formula.",
    "88093",
    "",
    [
      "CAS 127243-85-0/910228-02-3 (free base)"
    ]
  ],
  [
    "ing-cosing-32229",
    "bromothymol-blue",
    "Bromothymol Blue",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Colorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Colorant. (Phenol, 4,4'-(3H-2,1-benzoxathiol-3-ylidene)bis[2-bromo-3-methyl-6-(1-methylethyl)-, S,S-dioxide).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/151 của EU CosIng.",
    "EU CosIng Ref #32229 • CAS 76-59-5 • EC 200-971-2 • Annex IV/151. Chức năng công bố: Colorant. Mô tả kỹ thuật: Phenol, 4,4'-(3H-2,1-benzoxathiol-3-ylidene)bis[2-bromo-3-methyl-6-(1-methylethyl)-, S,S-dioxide.",
    "32229",
    "IV/151",
    [
      "CAS 76-59-5"
    ]
  ],
  [
    "ing-cosing-54969",
    "bromphenol-blue",
    "Bromphenol Blue",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (4,4'- (3H-2,1-Benzoxathiol-3-ylidene)Bis[2,6-Dibromophenol]-S,S-Dioxide).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54969 • CAS 115-39-9 • EC 204-086-2. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: 4,4'- (3H-2,1-Benzoxathiol-3-ylidene)Bis[2,6-Dibromophenol]-S,S-Dioxide.",
    "54969",
    "",
    [
      "CAS 115-39-9"
    ]
  ],
  [
    "ing-cosing-82373",
    "brown-rice-vinegar",
    "Brown Rice Vinegar",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Brown Rice Vinegar is the vinegar produced by the fermentation of unpolished brown rice).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82373 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Brown Rice Vinegar is the vinegar produced by the fermentation of unpolished brown rice.",
    "82373",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-54974",
    "buddleja-axillaris-leaf-extract",
    "Buddleja Axillaris Leaf Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (Buddleja Axillaris Leaf Extract is the extract of the leaves of Buddleja axillaris, Loganiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54974 • CAS 608134-67-4 • EC -. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: Buddleja Axillaris Leaf Extract is the extract of the leaves of Buddleja axillaris, Loganiaceae.",
    "54974",
    "",
    [
      "CAS 608134-67-4"
    ]
  ],
  [
    "ing-cosing-85288",
    "buddleja-davidii-leaf-extract",
    "Buddleja Davidii Leaf Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Buddleja Davidii Leaf Extract is the extract of the leaves of Buddleja davidii, Scrophulariaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85288 • CAS 94465-67-5 • EC 305-351-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Buddleja Davidii Leaf Extract is the extract of the leaves of Buddleja davidii, Scrophulariaceae.",
    "85288",
    "",
    [
      "CAS 94465-67-5"
    ]
  ],
  [
    "ing-cosing-31690",
    "bumetrizole",
    "Bumetrizole",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (Phenol, 2-(5-chloro-2H-benzotriazol-2-yl)-6-(1,1-dimethylethyl)-4-methyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #31690 • CAS 3896-11-5 • EC 223-445-4. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: Phenol, 2-(5-chloro-2H-benzotriazol-2-yl)-6-(1,1-dimethylethyl)-4-methyl-.",
    "31690",
    "",
    [
      "CAS 3896-11-5"
    ]
  ],
  [
    "ing-cosing-88209",
    "bursera-simaruba-bark-extract",
    "Bursera Simaruba Bark Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Bursera Simaruba Bark Extract is the extract of the bark of Bursera simaruba (L.), Burseraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88209 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Bursera Simaruba Bark Extract is the extract of the bark of Bursera simaruba (L.), Burseraceae.",
    "88209",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-31692",
    "butane",
    "Butane",
    "Thành phần điều hòa da (CosIng)",
    "Propellant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Propellant. (Butane, less than 0.1% w/w butadiene).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #31692 • CAS 106-97-8 • EC 203-448-7. Chức năng công bố: Propellant. Mô tả kỹ thuật: Butane, less than 0.1% w/w butadiene.",
    "31692",
    "",
    [
      "CAS 106-97-8"
    ]
  ],
  [
    "ing-cosing-95996",
    "butene-isobutene-copolymer",
    "Butene/Isobutene Copolymer",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Binding, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Humectant. (Butene, polymer with 2-methyl-1-propene).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #95996 • CAS 9044-17-1. Chức năng công bố: Binding, Humectant. Mô tả kỹ thuật: Butene, polymer with 2-methyl-1-propene.",
    "95996",
    "",
    [
      "CAS 9044-17-1"
    ]
  ],
  [
    "ing-cosing-31695",
    "butoxydiglycol",
    "Butoxydiglycol",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Solvent",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Solvent. (2-(2-Butoxyethoxy)ethanol; diethylene glycol monobutyl ether; DEGBE).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/187 (EC 1223/2009).",
    "EU CosIng Ref #31695 • CAS 112-34-5 • EC 203-961-6 • Annex III/187. Chức năng công bố: Fragrance, Solvent. Mô tả kỹ thuật: 2-(2-Butoxyethoxy)ethanol; diethylene glycol monobutyl ether; DEGBE.",
    "31695",
    "III/187",
    [
      "CAS 112-34-5"
    ]
  ],
  [
    "ing-cosing-31696",
    "butoxyethanol",
    "Butoxyethanol",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Solvent",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Solvent. (2-Butoxyethanol; ethylene glycol monobutyl ether; EGBE).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/188 (EC 1223/2009).",
    "EU CosIng Ref #31696 • CAS 111-76-2 • EC 203-905-0 • Annex III/188. Chức năng công bố: Fragrance, Solvent. Mô tả kỹ thuật: 2-Butoxyethanol; ethylene glycol monobutyl ether; EGBE.",
    "31696",
    "III/188",
    [
      "CAS 111-76-2"
    ]
  ],
  [
    "ing-cosing-89490",
    "butyl-3-glyceryl-ascorbate",
    "Butyl 3-Glyceryl Ascorbate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (L-Ascorbic acid, 2-O-butyl-3-O-(2,3-dihydroxypropyl)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89490 • CAS 1120360-69-1. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: L-Ascorbic acid, 2-O-butyl-3-O-(2,3-dihydroxypropyl)-.",
    "89490",
    "",
    [
      "CAS 1120360-69-1"
    ]
  ],
  [
    "ing-cosing-31706",
    "butyl-benzoate",
    "Butyl Benzoate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Fragrance, Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Preservative. (Butyl benzoate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/1a của EU CosIng.",
    "EU CosIng Ref #31706 • CAS 136-60-7 • EC 205-252-7 • Annex V/1a. Chức năng công bố: Fragrance, Preservative. Mô tả kỹ thuật: Butyl benzoate.",
    "31706",
    "V/1a",
    [
      "CAS 136-60-7"
    ]
  ],
  [
    "ing-cosing-85199",
    "butyl-diethanolamine",
    "Butyl Diethanolamine",
    "Chất điều chỉnh & đệm pH (CosIng) [Cấm EU Annex II]",
    "Buffering",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Buffering. (N-Butyl-N,N-Bis(2-Hydroxyethyl)amine; 2,2'-butyliminodiethanol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/62 (EC 1223/2009).",
    "EU CosIng Ref #85199 • CAS 102-79-4 • EC 203-055-0 • Annex III/62. Chức năng công bố: Buffering. Mô tả kỹ thuật: N-Butyl-N,N-Bis(2-Hydroxyethyl)amine; 2,2'-butyliminodiethanol.",
    "85199",
    "III/62",
    [
      "CAS 102-79-4"
    ]
  ],
  [
    "ing-cosing-54999",
    "butyl-ethyl-propanediol",
    "Butyl Ethyl Propanediol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (1,3-Propanediol, 2 –Butyl-2-Ethyl).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54999 • CAS 115-84-4 • EC 204-111-7. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: 1,3-Propanediol, 2 –Butyl-2-Ethyl.",
    "54999",
    "",
    [
      "CAS 115-84-4"
    ]
  ],
  [
    "ing-cosing-84499",
    "butyl-paba",
    "Butyl Paba",
    "Màng lọc chống nắng UV (CosIng) [Cấm EU Annex II]",
    "Uv Absorber",
    "uv_filter",
    "high",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (Butyl 4-aminobenzoate; Butyl PABA; Butyl p-aminobenzoate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/167 (EC 1223/2009).",
    "EU CosIng Ref #84499 • CAS 94-25-7 • EC 202-317-1 • Annex II/167. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: Butyl 4-aminobenzoate; Butyl PABA; Butyl p-aminobenzoate.",
    "84499",
    "II/167",
    [
      "CAS 94-25-7"
    ]
  ],
  [
    "ing-cosing-31719",
    "butyl-thioglycolate",
    "Butyl Thioglycolate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Hair Waving Or Straightening",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Waving Or Straightening. (Butyl mercaptoacetate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/2b (EC 1223/2009).",
    "EU CosIng Ref #31719 • CAS 10047-28-6 • EC 233-156-5 • Annex III/2b. Chức năng công bố: Hair Waving Or Straightening. Mô tả kỹ thuật: Butyl mercaptoacetate.",
    "31719",
    "III/2b",
    [
      "CAS 10047-28-6"
    ]
  ],
  [
    "ing-cosing-55004",
    "butylated-xylenol",
    "Butylated Xylenol",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (2-Butyl-4,6-dimethyl-phenol; 6-tert-Butyl-2,4-xylenol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55004 • CAS 1879-09-0 • EC 217-533-1. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 2-Butyl-4,6-dimethyl-phenol; 6-tert-Butyl-2,4-xylenol.",
    "55004",
    "",
    [
      "CAS 1879-09-0"
    ]
  ],
  [
    "ing-cosing-74757",
    "butylene-glycol-dicaprylate-dicaprate",
    "Butylene Glycol Dicaprylate/Dicaprate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (1,2-Butanediol, diesters with octanoic and decanoic acids).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74757. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: 1,2-Butanediol, diesters with octanoic and decanoic acids.",
    "74757",
    "",
    []
  ],
  [
    "ing-cosing-74762",
    "butyloctanol",
    "Butyloctanol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Solvent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Solvent. (2-Butyloctan-1-ol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74762 • CAS 3913-02-8 • EC 223-470-0. Chức năng công bố: Humectant, Solvent. Mô tả kỹ thuật: 2-Butyloctan-1-ol.",
    "74762",
    "",
    [
      "CAS 3913-02-8"
    ]
  ],
  [
    "ing-cosing-31733",
    "butyloctyl-salicylate",
    "Butyloctyl Salicylate",
    "Dung môi hòa tan nền (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Benzoic acid, 2-hydroxy-, 2-butyloctyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #31733 • CAS 190085-41-7. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Benzoic acid, 2-hydroxy-, 2-butyloctyl ester.",
    "31733",
    "",
    [
      "CAS 190085-41-7"
    ]
  ],
  [
    "ing-cosing-31734",
    "butylparaben",
    "Butylparaben",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Fragrance, Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Preservative. (Butyl 4-hydroxybenzoate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/12a của EU CosIng.",
    "EU CosIng Ref #31734 • CAS 94-26-8 • EC 202-318-7 • Annex V/12a. Chức năng công bố: Fragrance, Preservative. Mô tả kỹ thuật: Butyl 4-hydroxybenzoate.",
    "31734",
    "V/12a",
    [
      "CAS 94-26-8"
    ]
  ],
  [
    "ing-cosing-31735",
    "butylphenyl-methylpropional",
    "Butylphenyl Methylpropional",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (2-(4-tert-Butylbenzyl)propionaldehyde; BMHCA).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/1666 (EC 1223/2009).",
    "EU CosIng Ref #31735 • CAS 80-54-6 • EC 201-289-8 • Annex II/1666. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: 2-(4-tert-Butylbenzyl)propionaldehyde; BMHCA.",
    "31735",
    "II/1666",
    [
      "CAS 80-54-6"
    ]
  ],
  [
    "ing-cosing-55026",
    "butyrospermum-parkii-oil",
    "Butyrospermum Parkii Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Butyrospermum Parkii Oil is the liquid fraction obtained from the Shea TreeButyrospernum parkii, Sapotaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55026 • CAS 91080-23-8 • EC 293-515-7. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Butyrospermum Parkii Oil is the liquid fraction obtained from the Shea TreeButyrospernum parkii, Sapotaceae.",
    "55026",
    "",
    [
      "CAS 91080-23-8"
    ]
  ],
  [
    "ing-cosing-96384",
    "butyroyl-glutathione",
    "Butyroyl Glutathione",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Glycine, N-(1-oxobutyl)-L-.gamma.-glutamyl-L-cysteinyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96384 • CAS 690633-16-0. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Glycine, N-(1-oxobutyl)-L-.gamma.-glutamyl-L-cysteinyl-.",
    "96384",
    "",
    [
      "CAS 690633-16-0"
    ]
  ],
  [
    "ing-cosing-74614",
    "c10-18-triglycerides",
    "C10-18 Triglycerides",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Glycerides, C10-18).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74614 • CAS 85665-33-4 • EC 288-123-8. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Glycerides, C10-18.",
    "74614",
    "",
    [
      "CAS 85665-33-4"
    ]
  ],
  [
    "ing-cosing-74711",
    "c12-14-pareth-12",
    "C12-14 Pareth-12",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Alcohols, C12-14, ethoxylated (12 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74711 • CAS 68439-50-9 • EC 500-213-3. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Alcohols, C12-14, ethoxylated (12 mol EO average molar ratio).",
    "74711",
    "",
    [
      "CAS 68439-50-9"
    ]
  ],
  [
    "ing-cosing-74637",
    "c12-15-alkyl-lactate",
    "C12-15 Alkyl Lactate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Propanoic acid, 2-hydroxy-, C12-15-alkyl esters).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74637 • CAS 93925-36-1 • EC 300-338-1. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Propanoic acid, 2-hydroxy-, C12-15-alkyl esters.",
    "74637",
    "",
    [
      "CAS 93925-36-1"
    ]
  ],
  [
    "ing-cosing-54882",
    "c12-20-alkyl-glucoside",
    "C12-20 Alkyl Glucoside",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (C12-20 Alkyl Glucoside is the product obtained by the condensation of C12-20 alcohols with glucose).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #54882. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: C12-20 Alkyl Glucoside is the product obtained by the condensation of C12-20 alcohols with glucose.",
    "54882",
    "",
    []
  ],
  [
    "ing-cosing-83107",
    "c12-22-alkyl-acrylate-hydroxyethylacrylate-copolymer",
    "C12-22 Alkyl Acrylate/Hydroxyethylacrylate Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Binding, Light Stabilizer",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Light Stabilizer. (C12-22 Alkyl Acrylate/Hydroxyethylacrylate Copolymer is a copolymer of C12-22 alkyl acrylate and hydroxyethylacrylate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83107 • CAS - • EC -. Chức năng công bố: Binding, Light Stabilizer. Mô tả kỹ thuật: C12-22 Alkyl Acrylate/Hydroxyethylacrylate Copolymer is a copolymer of C12-22 alkyl acrylate and hydroxyethylacrylate.",
    "83107",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-32236",
    "c13-14-isoparaffin",
    "C13-14 Isoparaffin",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient, Solvent",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Solvent. (Alkanes, C13-14-iso).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32236 • CAS 246538-79-4. Chức năng công bố: Skin Conditioning - Emollient, Solvent. Mô tả kỹ thuật: Alkanes, C13-14-iso.",
    "32236",
    "",
    [
      "CAS 246538-79-4"
    ]
  ],
  [
    "ing-cosing-54892",
    "c14-22-alcohols",
    "C14-22 Alcohols",
    "Thành phần điều hòa da (CosIng)",
    "Emulsion Stabilising",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising. (C14-22 Alcohols is a mixture of synthetic fatty alcohols with 14 to 22 carbons in the alkyl chain).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #54892. Chức năng công bố: Emulsion Stabilising. Mô tả kỹ thuật: C14-22 Alcohols is a mixture of synthetic fatty alcohols with 14 to 22 carbons in the alkyl chain.",
    "54892",
    "",
    []
  ],
  [
    "ing-cosing-91129",
    "c15-19-alkane",
    "C15-19 Alkane",
    "Dung môi hòa tan nền (CosIng) [Cấm EU Annex II]",
    "Solvent",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Solvent. (C15-C19 Alkane is a mixture of alkanes with 15 to 19 carbon atoms in the alkyl chain).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/875 Distillates (petroleum), hydrotreated middle, except if the full refining history is known and it can be shown that the substance from which it is produced is not a carcinogen. (EC 1223/2009).",
    "EU CosIng Ref #91129 • CAS 64742-46-7; • EC 934-956-3 • Annex II/875 Distillates (petroleum), hydrotreated middle, except if the full refining history is known and it can be shown that the substance from which it is produced is not a carcinogen.. Chức năng công bố: Solvent. Mô tả kỹ thuật: C15-C19 Alkane is a mixture of alkanes with 15 to 19 carbon atoms in the alkyl chain..",
    "91129",
    "II/875 Distillates (petroleum), hydrotreated middle, except if the full refining history is known and it can be shown that the substance from which it is produced is not a carcinogen.",
    [
      "CAS 64742-46-7;"
    ]
  ],
  [
    "ing-cosing-96425",
    "c17-26-isoalkane",
    "C17-26 Isoalkane",
    "Màng lọc chống nắng UV (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Alkanes, C19-25-branched and linear).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96425 • CAS 2122228-95-7. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Alkanes, C19-25-branched and linear.",
    "96425",
    "",
    [
      "CAS 2122228-95-7"
    ]
  ],
  [
    "ing-cosing-93967",
    "caesalpinia-spinosa-fruit-extract",
    "Caesalpinia Spinosa Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Protecting. (Caesalpinia Spinosa Fruit Extract is the extract of the fruit of Caesalpinia spinosa, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93967. Chức năng công bố: Skin Protecting. Mô tả kỹ thuật: Caesalpinia Spinosa Fruit Extract is the extract of the fruit of Caesalpinia spinosa, Fabaceae..",
    "93967",
    "",
    []
  ],
  [
    "ing-cosing-55168",
    "caffeic-acid",
    "Caffeic Acid",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antioxidant, Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Fragrance. (3-(3,4-Dihydroxyphenyl)-2-Propenoic acid).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #55168 • CAS 331-39-5 • EC 206-361-2. Chức năng công bố: Antioxidant, Fragrance. Mô tả kỹ thuật: 3-(3,4-Dihydroxyphenyl)-2-Propenoic acid.",
    "55168",
    "",
    [
      "CAS 331-39-5"
    ]
  ],
  [
    "ing-cosing-86639",
    "caffeic-coco-coumaric-mangosteen-pericarp-esters",
    "Caffeic/Coco/Coumaric/Mangosteen Pericarp Esters",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Caffeic/Coco/Coumaric/Mangosteen Pericarp Esters is a complex mixture of esters formed by the transesterification reaction of caffeic, cocon).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86639 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Caffeic/Coco/Coumaric/Mangosteen Pericarp Esters is a complex mixture of esters formed by the transesterification reaction of caffeic, coconut and cou.",
    "86639",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-32304",
    "caffeine",
    "Caffeine",
    "Hương liệu / Tạo mùi (CosIng)",
    "Perfuming, Skin Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Perfuming, Skin Conditioning. (1H-Purine-2,6-dione, 3,7-dihydro-1,3,7-trimethyl-).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #32304 • CAS 58-08-2 • EC 200-362-1. Chức năng công bố: Perfuming, Skin Conditioning. Mô tả kỹ thuật: 1H-Purine-2,6-dione, 3,7-dihydro-1,3,7-trimethyl-.",
    "32304",
    "",
    [
      "CAS 58-08-2"
    ]
  ],
  [
    "ing-cosing-88672",
    "caffeoyl-pentapeptide-27",
    "Caffeoyl Pentapeptide-27",
    "Màng lọc chống nắng UV (CosIng)",
    "Antioxidant, Chelating",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Chelating. (Caffeoyl Pentapeptide-27 is the product obtained by the reaction of Caffeic Acid and Pentapeptide-27).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88672 • CAS - • EC -. Chức năng công bố: Antioxidant, Chelating. Mô tả kỹ thuật: Caffeoyl Pentapeptide-27 is the product obtained by the reaction of Caffeic Acid and Pentapeptide-27..",
    "88672",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85822",
    "caffeoyl-sh-octapeptide-4",
    "Caffeoyl SH-Octapeptide-4",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Caffeoyl sh-Octapeptide-4 is the reaction product of Caffeic Acid and sh-Octapeptide 4).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85822 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Caffeoyl sh-Octapeptide-4 is the reaction product of Caffeic Acid and sh-Octapeptide 4.",
    "85822",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85949",
    "caffeoyl-tripeptide-1",
    "Caffeoyl Tripeptide-1",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Caffeoyl Tripeptide-1 is the product obtained by the reaction of Caffeic Acid and Tripeptide-1).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85949 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Caffeoyl Tripeptide-1 is the product obtained by the reaction of Caffeic Acid and Tripeptide-1.",
    "85949",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86700",
    "caffeyl-glucoside",
    "Caffeyl Glucoside",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Caffeyl Glucoside is the product obtained by the reaction of Caffeic Acid and Glucose).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86700 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Caffeyl Glucoside is the product obtained by the reaction of Caffeic Acid and Glucose.",
    "86700",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-74881",
    "calamine",
    "Calamine",
    "Khoáng chất thấm dầu / Tạo ráo (CosIng)",
    "Absorbent, Opacifying",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent, Opacifying. (Calamine (zinc oxide and ferric oxide)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74881 • CAS 8011-96-9. Chức năng công bố: Absorbent, Opacifying. Mô tả kỹ thuật: Calamine (zinc oxide and ferric oxide).",
    "74881",
    "",
    [
      "CAS 8011-96-9"
    ]
  ],
  [
    "ing-cosing-55175",
    "calcium-ascorbate",
    "Calcium Ascorbate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (L-ascorbic acid, calcium salt (2:1)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55175 • CAS 5743-27-1 • EC 227-261-5. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: L-ascorbic acid, calcium salt (2:1).",
    "55175",
    "",
    [
      "CAS 5743-27-1"
    ]
  ],
  [
    "ing-cosing-32313",
    "calcium-benzoate",
    "Calcium Benzoate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Calcium dibenzoate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/1a của EU CosIng.",
    "EU CosIng Ref #32313 • CAS 2090-05-3 • EC 218-235-4 • Annex V/1a. Chức năng công bố: Preservative. Mô tả kỹ thuật: Calcium dibenzoate.",
    "32313",
    "V/1a",
    [
      "CAS 2090-05-3"
    ]
  ],
  [
    "ing-cosing-32314",
    "calcium-carbonate",
    "Calcium Carbonate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Abrasive, Buffering",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Abrasive, Buffering. (Calcium carbonate. CI 77220).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/124 của EU CosIng.",
    "EU CosIng Ref #32314 • CAS 471-34-1 • EC 207-439-9 -- 215-279-6 • Annex IV/124. Chức năng công bố: Abrasive, Buffering. Mô tả kỹ thuật: Calcium carbonate. CI 77220.",
    "32314",
    "IV/124",
    [
      "CAS 471-34-1"
    ]
  ],
  [
    "ing-cosing-32318",
    "calcium-chloride",
    "Calcium Chloride",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Astringent, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Astringent, Viscosity Controlling. (Calcium chloride).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32318 • CAS 10043-52-4 • EC 233-140-8. Chức năng công bố: Astringent, Viscosity Controlling. Mô tả kỹ thuật: Calcium chloride.",
    "32318",
    "",
    [
      "CAS 10043-52-4"
    ]
  ],
  [
    "ing-cosing-32323",
    "calcium-fluoride",
    "Calcium Fluoride",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiplaque, Oral Care",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiplaque, Oral Care. (Calcium fluoride).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/30 (EC 1223/2009).",
    "EU CosIng Ref #32323 • CAS 7789-75-5 • EC 232-188-7 • Annex III/30. Chức năng công bố: Antiplaque, Oral Care. Mô tả kỹ thuật: Calcium fluoride.",
    "32323",
    "III/30",
    [
      "CAS 7789-75-5"
    ]
  ],
  [
    "ing-cosing-55180",
    "calcium-fructoborate",
    "Calcium Fructoborate",
    "Chất hút ẩm / Giữ ẩm da (CosIng) [Cấm EU Annex II]",
    "Skin Conditioning - Humectant",
    "humectant",
    "high",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Humectant. (Calcium Fructoborate is the calcium salt of the reaction product of Boric Acid and Fructose).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/1396 (EC 1223/2009).",
    "EU CosIng Ref #55180 • CAS 250141-42-5 • Annex II/1396. Chức năng công bố: Skin Conditioning - Humectant. Mô tả kỹ thuật: Calcium Fructoborate is the calcium salt of the reaction product of Boric Acid and Fructose.",
    "55180",
    "II/1396",
    [
      "CAS 250141-42-5"
    ]
  ],
  [
    "ing-cosing-32326",
    "calcium-gluconate",
    "Calcium Gluconate",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Chelating, Skin Conditioning - Miscellaneous",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Chelating, Skin Conditioning - Miscellaneous. (Calcium gluconate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32326 • CAS 299-28-5 • EC 206-075-8. Chức năng công bố: Chelating, Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Calcium gluconate.",
    "32326",
    "",
    [
      "CAS 299-28-5"
    ]
  ],
  [
    "ing-cosing-32328",
    "calcium-hydroxide",
    "Calcium Hydroxide",
    "Chất điều chỉnh & đệm pH (CosIng) [Cấm EU Annex II]",
    "Buffering",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Buffering. (Calcium dihydroxide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/15c (EC 1223/2009).",
    "EU CosIng Ref #32328 • CAS 1305-62-0 • EC 215-137-3 • Annex III/15c. Chức năng công bố: Buffering. Mô tả kỹ thuật: Calcium dihydroxide.",
    "32328",
    "III/15c",
    [
      "CAS 1305-62-0"
    ]
  ],
  [
    "ing-cosing-74902",
    "calcium-lactate",
    "Calcium Lactate",
    "Chất điều chỉnh & đệm pH (CosIng)",
    "Astringent, Buffering",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Astringent, Buffering. (Calcium dilactate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74902 • CAS 814-80-2 • EC 212-406-7. Chức năng công bố: Astringent, Buffering. Mô tả kỹ thuật: Calcium dilactate.",
    "74902",
    "",
    [
      "CAS 814-80-2"
    ]
  ],
  [
    "ing-cosing-32332",
    "calcium-monofluorophosphate",
    "Calcium Monofluorophosphate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiplaque, Oral Care",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiplaque, Oral Care. (Calcium fluorophosphate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/29 (EC 1223/2009).",
    "EU CosIng Ref #32332 • CAS 7789-74-4 • EC 232-187-1 • Annex III/29. Chức năng công bố: Antiplaque, Oral Care. Mô tả kỹ thuật: Calcium fluorophosphate.",
    "32332",
    "III/29",
    [
      "CAS 7789-74-4"
    ]
  ],
  [
    "ing-cosing-74910",
    "calcium-pantothenate",
    "Calcium Pantothenate",
    "Thành phần điều hòa da (CosIng)",
    "Hair Conditioning, Skin Conditioning - Miscellaneous",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning - Miscellaneous. (beta-Alanine, N-(2,4-dihydroxy-3,3-dimethyl-1-oxobutyl)-, calcium salt (2:1),(R)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74910 • CAS 137-08-6 • EC 205-278-9. Chức năng công bố: Hair Conditioning, Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: beta-Alanine, N-(2,4-dihydroxy-3,3-dimethyl-1-oxobutyl)-, calcium salt (2:1),(R)-.",
    "74910",
    "",
    [
      "CAS 137-08-6"
    ]
  ],
  [
    "ing-cosing-32338",
    "calcium-paraben",
    "Calcium Paraben",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Calcium bis(4-hydroxybenzoate)).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/12 của EU CosIng.",
    "EU CosIng Ref #32338 • CAS 69959-44-0 • EC 274-235-4 • Annex V/12. Chức năng công bố: Preservative. Mô tả kỹ thuật: Calcium bis(4-hydroxybenzoate).",
    "32338",
    "V/12",
    [
      "CAS 69959-44-0"
    ]
  ],
  [
    "ing-cosing-55183",
    "calcium-pca",
    "Calcium PCA",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (L-Proline, 5-Oxo, Calcium Salt (2:1)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55183 • CAS 31377-05-6 • EC 250-602-4. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: L-Proline, 5-Oxo, Calcium Salt (2:1).",
    "55183",
    "",
    [
      "CAS 31377-05-6"
    ]
  ],
  [
    "ing-cosing-32339",
    "calcium-peroxide",
    "Calcium Peroxide",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Oxidising",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Oxidising. (Calcium peroxide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/12 (EC 1223/2009).",
    "EU CosIng Ref #32339 • CAS 1305-79-9 • EC 215-139-4 • Annex III/12. Chức năng công bố: Oxidising. Mô tả kỹ thuật: Calcium peroxide.",
    "32339",
    "III/12",
    [
      "CAS 1305-79-9"
    ]
  ],
  [
    "ing-cosing-85931",
    "calcium-phosphoryl-oligosaccharides",
    "Calcium Phosphoryl Oligosaccharides",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Oral Care",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Oral Care. (Calcium Phosphoryl Oligosaccharides is the calcium salt of the phosphoryl oligosaccharides obtained by the partial hydrolysis of potato star).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85931 • CAS - • EC -. Chức năng công bố: Humectant, Oral Care. Mô tả kỹ thuật: Calcium Phosphoryl Oligosaccharides is the calcium salt of the phosphoryl oligosaccharides obtained by the partial hydrolysis of potato starch.",
    "85931",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-32341",
    "calcium-propionate",
    "Calcium Propionate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Calcium dipropionate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/2 của EU CosIng.",
    "EU CosIng Ref #32341 • CAS 4075-81-4 • EC 223-795-8 • Annex V/2. Chức năng công bố: Preservative. Mô tả kỹ thuật: Calcium dipropionate.",
    "32341",
    "V/2",
    [
      "CAS 4075-81-4"
    ]
  ],
  [
    "ing-cosing-32344",
    "calcium-salicylate",
    "Calcium Salicylate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Calcium disalicylate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/3 của EU CosIng.",
    "EU CosIng Ref #32344 • CAS 824-35-1 • EC 212-525-4 • Annex V/3. Chức năng công bố: Preservative. Mô tả kỹ thuật: Calcium disalicylate.",
    "32344",
    "V/3",
    [
      "CAS 824-35-1"
    ]
  ],
  [
    "ing-cosing-55187",
    "calcium-sodium-borosilicate",
    "Calcium Sodium Borosilicate",
    "Thành phần điều hòa da (CosIng)",
    "Bulking",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bulking. (Calcium Sodium Borosilicate is a glass consisting essentially of calcium and sodium borosilicates).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55187 • CAS 65997-17-3 / 1204320-21-7 / 308066-97-9 • EC 266-046-0 / - / -. Chức năng công bố: Bulking. Mô tả kỹ thuật: Calcium Sodium Borosilicate is a glass consisting essentially of calcium and sodium borosilicates..",
    "55187",
    "",
    []
  ],
  [
    "ing-cosing-96735",
    "calcium-sodium-fluorophosphosilicate",
    "Calcium Sodium Fluorophosphosilicate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Oral Care",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Oral Care. (Calcium Sodium Fluorophosphosilicate is the inorganic compound consisting of calcium chloride, calcium fluoride and oxides of silicon, calci).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/30 (EC 1223/2009).",
    "EU CosIng Ref #96735 • Annex III/30. Chức năng công bố: Oral Care. Mô tả kỹ thuật: Calcium Sodium Fluorophosphosilicate is the inorganic compound consisting of calcium chloride, calcium fluoride and oxides of silicon, calcium, sodium.",
    "96735",
    "III/30",
    []
  ],
  [
    "ing-cosing-32346",
    "calcium-sorbate",
    "Calcium Sorbate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Calcium dihexa-2,4-dienoate, (E,E)-).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/4 của EU CosIng.",
    "EU CosIng Ref #32346 • CAS 7492-55-9 • EC 231-321-6 • Annex V/4. Chức năng công bố: Preservative. Mô tả kỹ thuật: Calcium dihexa-2,4-dienoate, (E,E)-.",
    "32346",
    "V/4",
    [
      "CAS 7492-55-9"
    ]
  ],
  [
    "ing-cosing-32347",
    "calcium-stearate",
    "Calcium Stearate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Anticaking, Colorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Anticaking, Colorant. (Calcium distearate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/150 của EU CosIng.",
    "EU CosIng Ref #32347 • CAS 1592-23-0 • EC 216-472-8 • Annex IV/150. Chức năng công bố: Anticaking, Colorant. Mô tả kỹ thuật: Calcium distearate.",
    "32347",
    "IV/150",
    [
      "CAS 1592-23-0"
    ]
  ],
  [
    "ing-cosing-32349",
    "calcium-sulfate",
    "Calcium Sulfate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Abrasive, Bulking",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Abrasive, Bulking. (Calcium sulphate (CI 77231)).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/125 của EU CosIng.",
    "EU CosIng Ref #32349 • CAS 7778-18-9 • EC 231-900-3 • Annex IV/125. Chức năng công bố: Abrasive, Bulking. Mô tả kỹ thuật: Calcium sulphate (CI 77231).",
    "32349",
    "IV/125",
    [
      "CAS 7778-18-9"
    ]
  ],
  [
    "ing-cosing-55191",
    "calcium-sulfate-hydrate",
    "Calcium Sulfate Hydrate",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Abrasive, Anticaking",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Anticaking. (Alabaster).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55191 • CAS 13397-24-5. Chức năng công bố: Abrasive, Anticaking. Mô tả kỹ thuật: Alabaster.",
    "55191",
    "",
    [
      "CAS 13397-24-5"
    ]
  ],
  [
    "ing-cosing-32350",
    "calcium-sulfide",
    "Calcium Sulfide",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Depilatory",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Depilatory. (Calcium sulphide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/23 (EC 1223/2009).",
    "EU CosIng Ref #32350 • CAS 20548-54-3 • EC 243-873-5 • Annex III/23. Chức năng công bố: Depilatory. Mô tả kỹ thuật: Calcium sulphide.",
    "32350",
    "III/23",
    [
      "CAS 20548-54-3"
    ]
  ],
  [
    "ing-cosing-32352",
    "calcium-thioglycolate",
    "Calcium Thioglycolate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Depilatory, Exfoliating",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Depilatory, Exfoliating. (Calcium bis(mercaptoacetate)).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/2a (EC 1223/2009).",
    "EU CosIng Ref #32352 • CAS 5793-98-6 (hydrate)/ 814-71-1 (anhydrous) / 65208-41-5 (hydrate) • EC - / 212-402-5 / 249-881-5 • Annex III/2a. Chức năng công bố: Depilatory, Exfoliating. Mô tả kỹ thuật: Calcium bis(mercaptoacetate).",
    "32352",
    "III/2a",
    []
  ],
  [
    "ing-cosing-82345",
    "calcium-thioglycolate-hydroxide",
    "Calcium Thioglycolate Hydroxide",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Depilatory",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Depilatory. (Acetic Acid, Mercapto-, Calcium Salt (1:1), Trihydrate; Calcium sulphidoacetate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/2a (EC 1223/2009).",
    "EU CosIng Ref #82345 • Annex III/2a. Chức năng công bố: Depilatory. Mô tả kỹ thuật: Acetic Acid, Mercapto-, Calcium Salt (1:1), Trihydrate; Calcium sulphidoacetate.",
    "82345",
    "III/2a",
    []
  ],
  [
    "ing-cosing-32354",
    "calcium-undecylenate",
    "Calcium Undecylenate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antimicrobial, Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Preservative. (Calcium diundec-10-enoate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/18 của EU CosIng.",
    "EU CosIng Ref #32354 • CAS 1322-14-1 • EC 215-331-8 • Annex V/18. Chức năng công bố: Antimicrobial, Preservative. Mô tả kỹ thuật: Calcium diundec-10-enoate.",
    "32354",
    "V/18",
    [
      "CAS 1322-14-1"
    ]
  ],
  [
    "ing-cosing-85228",
    "calophyllum-inophyllum-leaf-extract",
    "Calophyllum Inophyllum Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Calophyllum Inophyllum Leaf Extract is the extract of the leaves of Calophyllum inophyllum, Hypericaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85228 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Calophyllum Inophyllum Leaf Extract is the extract of the leaves of Calophyllum inophyllum, Hypericaceae.",
    "85228",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55202",
    "calophyllum-inophyllum-seed-oil",
    "Calophyllum Inophyllum Seed Oil",
    "Màng lọc chống nắng UV (CosIng)",
    "Antimicrobial, Antioxidant",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Calophyllum Inophyllum Seed oil is the fixed oil expressed from the seeds of Calophyllum inophyllum, Hypericaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55202 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Calophyllum Inophyllum Seed oil is the fixed oil expressed from the seeds of Calophyllum inophyllum, Hypericaceae.",
    "55202",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85845",
    "calophyllum-tacamahaca-seed-extract",
    "Calophyllum Tacamahaca Seed Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Calophyllum Tacamahaca Seed Extract is the extract of the seeds of Calophyllum tacamahaca, Calophyllaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85845 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Calophyllum Tacamahaca Seed Extract is the extract of the seeds of Calophyllum tacamahaca, Calophyllaceae.",
    "85845",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55212",
    "camellia-japonica-seed-oil",
    "Camellia Japonica Seed Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Camellia Japonica Seed Oil is the fixed oil expressed from the seeds of the Camellia, Camellia japonica L., Theaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55212 • CAS 223748-13-8 • EC -. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Camellia Japonica Seed Oil is the fixed oil expressed from the seeds of the Camellia, Camellia japonica L., Theaceae.",
    "55212",
    "",
    [
      "CAS 223748-13-8"
    ]
  ],
  [
    "ing-cosing-55217",
    "camellia-oleifera-seed-oil",
    "Camellia Oleifera Seed Oil",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Camellia Oleifera Seed Oil is a fixed oil from the seeds of Camellia oleifera, Theaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55217 • CAS 225233-97-6 • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Camellia Oleifera Seed Oil is a fixed oil from the seeds of Camellia oleifera, Theaceae.",
    "55217",
    "",
    [
      "CAS 225233-97-6"
    ]
  ],
  [
    "ing-cosing-55218",
    "camellia-sinensis-catechins",
    "Camellia Sinensis Catechins",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antioxidant, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Perfuming. (Camellia Sinensis Catechins is a mixture of catechins obtained from the leaves of Tea, Camellia sinensis, Theaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #55218 • CAS 84650-60-2 • EC 283-519-7. Chức năng công bố: Antioxidant, Perfuming. Mô tả kỹ thuật: Camellia Sinensis Catechins is a mixture of catechins obtained from the leaves of Tea, Camellia sinensis, Theaceae.",
    "55218",
    "",
    [
      "CAS 84650-60-2"
    ]
  ],
  [
    "ing-cosing-99101",
    "camellia-sinensis-catechins-palmitates",
    "Camellia Sinensis Catechins Palmitates",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Camellia Sinensis Catechins Palmitates is the product obtained by the reaction of Palmitic Acid with Camellia Sinensis Catechins).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #99101 • CAS 1448315-04-5 (generic). Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Camellia Sinensis Catechins Palmitates is the product obtained by the reaction of Palmitic Acid with Camellia Sinensis Catechins..",
    "99101",
    "",
    [
      "CAS 1448315-04-5 (generic)"
    ]
  ],
  [
    "ing-cosing-95857",
    "camellia-sinensis-extract",
    "Camellia Sinensis Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (Camellia Sinensis Extract is the extract of the whole plant Camellia sinensis, Theaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #95857 • CAS 84650-60-2 • EC 283-519-7 (I). Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: Camellia Sinensis Extract is the extract of the whole plant Camellia sinensis, Theaceae..",
    "95857",
    "",
    [
      "CAS 84650-60-2"
    ]
  ],
  [
    "ing-cosing-87269",
    "camellia-sinensis-flower-leaf-stem-juice",
    "Camellia Sinensis Flower/Leaf/Stem Juice",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antioxidant, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Perfuming. (Camellia Sinensis Flower/Leaf/Stem Juice is the juice expressed from the flowers, leaves and stems of the Tea, Camellia sinensis, Theaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #87269 • CAS 84650-60-2 • EC 283-519-7. Chức năng công bố: Antioxidant, Perfuming. Mô tả kỹ thuật: Camellia Sinensis Flower/Leaf/Stem Juice is the juice expressed from the flowers, leaves and stems of the Tea, Camellia sinensis, Theaceae.",
    "87269",
    "",
    [
      "CAS 84650-60-2"
    ]
  ],
  [
    "ing-cosing-55221",
    "camellia-sinensis-leaf-oil",
    "Camellia Sinensis Leaf Oil",
    "Tinh dầu thơm thực vật (CosIng)",
    "Antioxidant, Skin Conditioning",
    "essential_oil",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Camellia Sinensis Leaf Oil is the oil derived from the leaves of the Tea plant, Camellia sinensis, Theaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #55221 • CAS 68916-73-4 • EC -. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Camellia Sinensis Leaf Oil is the oil derived from the leaves of the Tea plant, Camellia sinensis, Theaceae.",
    "55221",
    "",
    [
      "CAS 68916-73-4"
    ]
  ],
  [
    "ing-cosing-55223",
    "camellia-sinensis-leaf-water",
    "Camellia Sinensis Leaf Water",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Camellia Sinensis Leaf Water is an aqueous solution of the odoriferous principles of the leaves of the Tea, Camellia sinensis, Theaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #55223 • CAS 84650-60-2 • EC 283-519-7. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Camellia Sinensis Leaf Water is an aqueous solution of the odoriferous principles of the leaves of the Tea, Camellia sinensis, Theaceae.",
    "55223",
    "",
    [
      "CAS 84650-60-2"
    ]
  ],
  [
    "ing-cosing-98511",
    "camellia-sinensis-leaf-stalk-extract",
    "Camellia Sinensis Leaf/Stalk Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Camellia Sinensis Leaf/Stalk Extract is the extract of the leaves and stalks of Camellia sinensis).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #98511 • CAS 84650-60-2 (generic) • EC 283-519-7. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Camellia Sinensis Leaf/Stalk Extract is the extract of the leaves and stalks of Camellia sinensis..",
    "98511",
    "",
    [
      "CAS 84650-60-2 (generic)"
    ]
  ],
  [
    "ing-cosing-55225",
    "camellia-sinensis-seed-extract",
    "Camellia Sinensis Seed Extract",
    "Hương liệu / Tạo mùi (CosIng)",
    "Humectant, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Humectant, Perfuming. (Camellia Sinensis Seed Extract is an extract of the seeds of the Tea, Camellia sinensis, Theaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #55225 • CAS 84650-60-2 • EC 283-519-7. Chức năng công bố: Humectant, Perfuming. Mô tả kỹ thuật: Camellia Sinensis Seed Extract is an extract of the seeds of the Tea, Camellia sinensis, Theaceae.",
    "55225",
    "",
    [
      "CAS 84650-60-2"
    ]
  ],
  [
    "ing-cosing-55226",
    "camellia-sinensis-seed-oil",
    "Camellia Sinensis Seed Oil",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Camellia Sinensis Seed Oil is the oil expressed from the seeds from the Tea, Camellia sinensis, Theaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55226 • CAS 68916-73-4 • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Camellia Sinensis Seed Oil is the oil expressed from the seeds from the Tea, Camellia sinensis, Theaceae.",
    "55226",
    "",
    [
      "CAS 68916-73-4"
    ]
  ],
  [
    "ing-cosing-95164",
    "camellia-sinensis-seed-oil-aminopropanediol-amides-esters",
    "Camellia Sinensis Seed Oil Aminopropanediol Amides/Esters",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Hair Conditioning, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Humectant. (Camellia Sinensis Seed Oil Aminopropanediol Amides/Esters is the complex mixture of esters and amides obtained by the reaction of Camellia S).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #95164 • CAS 68916-73-4. Chức năng công bố: Hair Conditioning, Humectant. Mô tả kỹ thuật: Camellia Sinensis Seed Oil Aminopropanediol Amides/Esters is the complex mixture of esters and amides obtained by the reaction of Camellia Sinensis Se.",
    "95164",
    "",
    [
      "CAS 68916-73-4"
    ]
  ],
  [
    "ing-cosing-32378",
    "camphor-benzalkonium-methosulfate",
    "Camphor Benzalkonium Methosulfate",
    "Màng lọc chống nắng UV (CosIng)",
    "Antimicrobial, Antistatic",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antistatic. (Methyl N,N,N-trimethyl-4-[(4,7,7-trimethyl-3-oxobicyclo[2.2.1]hept-2-ylidene)methyl]anilinium sulphate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục VI/2 của EU CosIng.",
    "EU CosIng Ref #32378 • CAS 52793-97-2 • EC 258-190-8 • Annex VI/2. Chức năng công bố: Antimicrobial, Antistatic. Mô tả kỹ thuật: Methyl N,N,N-trimethyl-4-[(4,7,7-trimethyl-3-oxobicyclo[2.2.1]hept-2-ylidene)methyl]anilinium sulphate.",
    "32378",
    "VI/2",
    [
      "CAS 52793-97-2"
    ]
  ],
  [
    "ing-cosing-82276",
    "campsis-grandiflora-flower-extract",
    "Campsis Grandiflora Flower Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Campsis Grandiflora Flower Extract is an extract obtained from the flowers of the Chinese trumpet-creeper, Campsis grandiflora, Bignoniaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82276 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Campsis Grandiflora Flower Extract is an extract obtained from the flowers of the Chinese trumpet-creeper, Campsis grandiflora, Bignoniaceae.",
    "82276",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82338",
    "candelilla-jojoba-rice-bran-polyglyceryl-3-esters",
    "Candelilla/Jojoba/Rice Bran Polyglyceryl-3 Esters",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Emulsion Stabilising, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Surfactant - Cleansing. (Candelilla/Jojoba/Rice Bran Polyglyceryl-3 Esters is a product obtained by the transesterification of Polyglycerin-3 and Euphorbia Cerifera).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #82338 • CAS - • EC -. Chức năng công bố: Emulsion Stabilising, Surfactant - Cleansing. Mô tả kỹ thuật: Candelilla/Jojoba/Rice Bran Polyglyceryl-3 Esters is a product obtained by the transesterification of Polyglycerin-3 and Euphorbia Cerifera (Candelill.",
    "82338",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83049",
    "canna-generalis-rhizome-extract",
    "Canna Generalis Rhizome Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Canna Generalis Rhizome Extract is the extract of the rhizomes of Canna generalis, Cannaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83049 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Canna Generalis Rhizome Extract is the extract of the rhizomes of Canna generalis, Cannaceae.",
    "83049",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-93486",
    "cannabidiol-synthetically-produced",
    "Cannabidiol - Synthetically Produced",
    "Chất chống oxy hóa công thức (CosIng)",
    "Anti-Sebum, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Sebum, Antioxidant. (1,3-Benzenediol, 2-[(1R,6R)-3-methyl-6-(1-methylethenyl)-2-cyclohexen-1-yl]-5-pentyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93486 • CAS 13956-29-1. Chức năng công bố: Anti-Sebum, Antioxidant. Mô tả kỹ thuật: 1,3-Benzenediol, 2-[(1R,6R)-3-methyl-6-(1-methylethenyl)-2-cyclohexen-1-yl]-5-pentyl-.",
    "93486",
    "",
    [
      "CAS 13956-29-1"
    ]
  ],
  [
    "ing-cosing-99628",
    "cannabis-sativa-root-extract",
    "Cannabis Sativa Root Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Cannabis Sativa Root Extract is the extract of the roots of Cannabis sativa).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #99628 • CAS 89958-21-4 (generic) • EC 289-644-3. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Cannabis Sativa Root Extract is the extract of the roots of Cannabis sativa..",
    "99628",
    "",
    [
      "CAS 89958-21-4 (generic)"
    ]
  ],
  [
    "ing-cosing-55065",
    "cannabis-sativa-seed-oil",
    "Cannabis Sativa Seed Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Cannabis Sativa Seed Oil is the fixed oil expressed from the seeds of Cannabis sativa L., Cannabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55065 • CAS 89958-21-4 • EC 289-644-3. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Cannabis Sativa Seed Oil is the fixed oil expressed from the seeds of Cannabis sativa L., Cannabaceae.",
    "55065",
    "",
    [
      "CAS 89958-21-4"
    ]
  ],
  [
    "ing-cosing-99572",
    "cannabis-sativa-seed-stem-oil",
    "Cannabis Sativa Seed/Stem Oil",
    "Chất hút ẩm / Giữ ẩm da (CosIng) [Cấm EU Annex II]",
    "Skin Conditioning - Emollient, Skin Conditioning - Humectant",
    "humectant",
    "high",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Skin Conditioning - Humectant. (Cannabis Sativa Seed/Stem Oil is the oil expressed from the seeds and stems of Cannabis sativa).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/306 = Narcotics, natural and synthetic: All substances listed in Tables I and II of the single Convention on narcotic drugs signed in New York on 30 March 1961. (EC 1223/2009).",
    "EU CosIng Ref #99572 • CAS 89958-21-4 (generic) • EC 289-644-3 • Annex II/306 = Narcotics, natural and synthetic: All substances listed in Tables I and II of the single Convention on narcotic drugs signed in New York on 30 March 1961.. Chức năng công bố: Skin Conditioning - Emollient, Skin Conditioning - Humectant. Mô tả kỹ thuật: Cannabis Sativa Seed/Stem Oil is the oil expressed from the seeds and stems of Cannabis sativa..",
    "99572",
    "II/306 = Narcotics, natural and synthetic: All substances listed in Tables I and II of the single Convention on narcotic drugs signed in New York on 30 March 1961.",
    [
      "CAS 89958-21-4 (generic)"
    ]
  ],
  [
    "ing-cosing-74796",
    "canola-oil",
    "Canola Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Canola Oil is an oil derived from Brassica napus L., Brassicaceae, low in erucic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74796 • CAS 120962-03-0 • EC -. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Canola Oil is an oil derived from Brassica napus L., Brassicaceae, low in erucic acid.",
    "74796",
    "",
    [
      "CAS 120962-03-0"
    ]
  ],
  [
    "ing-cosing-55069",
    "capparis-moonii-fruit-extract",
    "Capparis Moonii Fruit Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Capparis Moonii Fruit Extract is the extract of the fruit of the Caper, Capparis mooni, Capparidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55069 • CAS 93333-84-7 • EC 297-054-2. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Capparis Moonii Fruit Extract is the extract of the fruit of the Caper, Capparis mooni, Capparidaceae.",
    "55069",
    "",
    [
      "CAS 93333-84-7"
    ]
  ],
  [
    "ing-cosing-32393",
    "capramide-dea",
    "Capramide DEA",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Antistatic, Hair Conditioning",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (N,N-bis(2-Hydroxyethyl)decan-1-amide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #32393 • CAS 136-26-5 • EC 205-234-9 • Annex III/60. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: N,N-bis(2-Hydroxyethyl)decan-1-amide.",
    "32393",
    "III/60",
    [
      "CAS 136-26-5"
    ]
  ],
  [
    "ing-cosing-85456",
    "caprooyl-tetrapeptide-3",
    "Caprooyl Tetrapeptide-3",
    "Thành phần điều hòa da (CosIng)",
    "Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Protecting. (Caprooyl Tetrapeptide-3 is the product obtained by the reaction of Caproic Acid and Tetrapeptide-3).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85456 • CAS - • EC -. Chức năng công bố: Skin Protecting. Mô tả kỹ thuật: Caprooyl Tetrapeptide-3 is the product obtained by the reaction of Caproic Acid and Tetrapeptide-3.",
    "85456",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-90425",
    "caproyl-dipeptide-21-amide",
    "Caproyl Dipeptide-21 Amide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (L-Glutamamide, N-(1-oxodecyl)-L-glutaminyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #90425 • CAS 1321521-87-2. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: L-Glutamamide, N-(1-oxodecyl)-L-glutaminyl-.",
    "90425",
    "",
    [
      "CAS 1321521-87-2"
    ]
  ],
  [
    "ing-cosing-95041",
    "caprylamide-mea",
    "Caprylamide MEA",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Antioxidant, Skin Conditioning",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Octanamide, N-(2-hydroxyethyl)-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #95041 • CAS 7112-02-9 • Annex III/60. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Octanamide, N-(2-hydroxyethyl)-.",
    "95041",
    "III/60",
    [
      "CAS 7112-02-9"
    ]
  ],
  [
    "ing-cosing-74815",
    "caprylic-capric-glycerides",
    "Caprylic/Capric Glycerides",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (Caprylic/Capric Glycerides is a mixture of mono, di and triglycerides of caprylic and capric acids).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74815 • CAS 85409-09-2 • EC 287-075-5. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: Caprylic/Capric Glycerides is a mixture of mono, di and triglycerides of caprylic and capric acids..",
    "74815",
    "",
    [
      "CAS 85409-09-2"
    ]
  ],
  [
    "ing-cosing-86818",
    "caprylic-capric-camellia-sinensis-leaf-extract-esters",
    "Caprylic/Capric/Camellia Sinensis Leaf Extract Esters",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Caprylic/Capric/Camellia Sinensis Leaf Extract Esters is a complex mixture of esters formed by the transesterification reaction of Caprylic/).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86818 • CAS - • EC -. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Caprylic/Capric/Camellia Sinensis Leaf Extract Esters is a complex mixture of esters formed by the transesterification reaction of Caprylic/Capric Tri.",
    "86818",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-74851",
    "capryloyl-glycine",
    "Capryloyl Glycine",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Anti-Seborrheic, Anti-Sebum",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Anti-Sebum. (N-(1-oxooctyl)glycine).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74851 • CAS 14246-53-8 • EC 238-122-3. Chức năng công bố: Anti-Seborrheic, Anti-Sebum. Mô tả kỹ thuật: N-(1-oxooctyl)glycine.",
    "74851",
    "",
    [
      "CAS 14246-53-8"
    ]
  ],
  [
    "ing-cosing-96138",
    "capryloyl-sarcosine",
    "Capryloyl Sarcosine",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Anti-Sebum, Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Anti-Sebum, Preservative. (Glycine, N-methyl-N-(1-oxooctyl)-).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #96138 • CAS 2421-32-1. Chức năng công bố: Anti-Sebum, Preservative. Mô tả kỹ thuật: Glycine, N-methyl-N-(1-oxooctyl)-.",
    "96138",
    "",
    [
      "CAS 2421-32-1"
    ]
  ],
  [
    "ing-cosing-89479",
    "caprylyl-2-glyceryl-ascorbate",
    "Caprylyl 2-Glyceryl Ascorbate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (L-Ascorbic acid 2-O-(2,3-dihydroxypropyl)-3-O-octyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89479 • CAS 1359731-61-5. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: L-Ascorbic acid 2-O-(2,3-dihydroxypropyl)-3-O-octyl-.",
    "89479",
    "",
    [
      "CAS 1359731-61-5"
    ]
  ],
  [
    "ing-cosing-89478",
    "caprylyl-3-glyceryl-ascorbate",
    "Caprylyl 3-Glyceryl Ascorbate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (L-Ascorbic acid, 3-O-(2,3-dihydroxypropyl)-2-O-octyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89478 • CAS 1120360-26-0. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: L-Ascorbic acid, 3-O-(2,3-dihydroxypropyl)-2-O-octyl-.",
    "89478",
    "",
    [
      "CAS 1120360-26-0"
    ]
  ],
  [
    "ing-cosing-92290",
    "caprylyl-gallate",
    "Caprylyl Gallate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Benzoic acid, 3,4,5-trihydroxy-, octyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #92290 • CAS 1034-01-1 • EC 213-853-0 (I). Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Benzoic acid, 3,4,5-trihydroxy-, octyl ester.",
    "92290",
    "",
    [
      "CAS 1034-01-1"
    ]
  ],
  [
    "ing-cosing-99098",
    "caprylyl-itaconate",
    "Caprylyl Itaconate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Butanedioic acid, 2-methylene-, 4-octyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #99098 • CAS 3133-16-2. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Butanedioic acid, 2-methylene-, 4-octyl ester.",
    "99098",
    "",
    [
      "CAS 3133-16-2"
    ]
  ],
  [
    "ing-cosing-32427",
    "caprylyl-capryl-glucoside",
    "Caprylyl/Capryl Glucoside",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Foaming",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Foaming. (D-Glucopyranose, oligomers, decyl octyl glycosides).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #32427 • CAS 68515-73-1 • EC 500-220-1. Chức năng công bố: Cleansing, Foaming. Mô tả kỹ thuật: D-Glucopyranose, oligomers, decyl octyl glycosides.",
    "32427",
    "",
    [
      "CAS 68515-73-1"
    ]
  ],
  [
    "ing-cosing-32428",
    "capsanthin-capsorubin",
    "Capsanthin/Capsorubin",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Colorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Colorant. (Capsanthin/Capsorubin is a coloring material derived from paprika oleoresin. It is a mixture of pigments consisting predominantly of capsant).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/147 của EU CosIng.",
    "EU CosIng Ref #32428 • CAS 465-42-9 • EC 207-364-1 • Annex IV/147. Chức năng công bố: Colorant. Mô tả kỹ thuật: Capsanthin/Capsorubin is a coloring material derived from paprika oleoresin. It is a mixture of pigments consisting predominantly of capsanthin and ca.",
    "32428",
    "IV/147",
    [
      "CAS 465-42-9"
    ]
  ],
  [
    "ing-cosing-84175",
    "capsella-bursa-pastoris-sprout-water",
    "Capsella Bursa-pastoris Sprout Water",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Capsella Bursa-Pastoris Sprout Water is the aqueous solution of the steam distillates obtained from the sprouts of the Shepherd's Purse, Cap).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84175 • CAS 84604-19-3 • EC 283-297-1. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Capsella Bursa-Pastoris Sprout Water is the aqueous solution of the steam distillates obtained from the sprouts of the Shepherd's Purse, Capsella burs.",
    "84175",
    "",
    [
      "CAS 84604-19-3"
    ]
  ],
  [
    "ing-cosing-55144",
    "capsicum-annuum-fruit-extract",
    "Capsicum Annuum Fruit Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Anti-Seborrheic, Antimicrobial",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Antimicrobial. (Capsicum Annuum Fruit Extract is an extract of the fruits of the Capsicum, Capsicum annuum L., Solanaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55144 • CAS 84625-29-6 • EC 283-403-6. Chức năng công bố: Anti-Seborrheic, Antimicrobial. Mô tả kỹ thuật: Capsicum Annuum Fruit Extract is an extract of the fruits of the Capsicum, Capsicum annuum L., Solanaceae.",
    "55144",
    "",
    [
      "CAS 84625-29-6"
    ]
  ],
  [
    "ing-cosing-55150",
    "capsicum-frutescens-fruit-powder",
    "Capsicum Frutescens Fruit Powder",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Capsicum Frutescens Fruit Powder is the powder obtained from the dried, crushed fruit of the Cayenne Pepper, Capsicum fructescens L., Solana).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55150 • CAS 85940-30-3 • EC 288-920-0. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Capsicum Frutescens Fruit Powder is the powder obtained from the dried, crushed fruit of the Cayenne Pepper, Capsicum fructescens L., Solanaceae.",
    "55150",
    "",
    [
      "CAS 85940-30-3"
    ]
  ],
  [
    "ing-cosing-85895",
    "caragana-sinica-flower-extract",
    "Caragana Sinica Flower Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Caragana Sinica Flower Extract is the extract of the flowers of Caragana sinica, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85895 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Caragana Sinica Flower Extract is the extract of the flowers of Caragana sinica, Fabaceae.",
    "85895",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85894",
    "caragana-sinica-root-extract",
    "Caragana Sinica Root Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Caragana Sinica Root Extract is the extract of the roots of Caragana sinica, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85894 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Caragana Sinica Root Extract is the extract of the roots of Caragana sinica, Fabaceae.",
    "85894",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-32434",
    "caramel",
    "Caramel",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Colorant, Fragrance",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Colorant, Fragrance. (Caramel is the concentrated solution obtained from heating sucrose or glucose solutions).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/146 của EU CosIng.",
    "EU CosIng Ref #32434 • CAS 8028-89-5 • EC 232-435-9 • Annex IV/146. Chức năng công bố: Colorant, Fragrance. Mô tả kỹ thuật: Caramel is the concentrated solution obtained from heating sucrose or glucose solutions..",
    "32434",
    "IV/146",
    [
      "CAS 8028-89-5"
    ]
  ],
  [
    "ing-cosing-55153",
    "carapa-guaianensis-seed-oil",
    "Carapa Guaianensis Seed Oil",
    "Thành phần điều hòa da (CosIng)",
    "Denaturant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Denaturant, Skin Conditioning. (Carapa Guaianensis Seed Oil is the fixed oil expressed from the seeds of Carapa guaianensis, Meliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55153 • CAS 352458-32-3; 906347-26-0 • EC - / -. Chức năng công bố: Denaturant, Skin Conditioning. Mô tả kỹ thuật: Carapa Guaianensis Seed Oil is the fixed oil expressed from the seeds of Carapa guaianensis, Meliaceae.",
    "55153",
    "",
    [
      "CAS 352458-32-3; 906347-26-0"
    ]
  ],
  [
    "ing-cosing-85710",
    "carboxydecyl-trisiloxane",
    "Carboxydecyl Trisiloxane",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning, Soothing",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Soothing.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85710 • CAS - • EC -. Chức năng công bố: Skin Conditioning, Soothing.",
    "85710",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82867",
    "carboxymethyl-chitosan-myristamide",
    "Carboxymethyl Chitosan Myristamide",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Carboxymethyl Chitosan Myristamide is the product obtained by the reaction of myristic acid with Carboxymethyl Chitosan).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82867 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Carboxymethyl Chitosan Myristamide is the product obtained by the reaction of myristic acid with Carboxymethyl Chitosan.",
    "82867",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55079",
    "carica-papaya-fruit-extract",
    "Carica Papaya Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Carica Papaya Fruit Extract is an extract of the fruit of the Papaya, Carica papaya L., Caricaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55079 • CAS 84012-30-6 • EC 281-675-0. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Carica Papaya Fruit Extract is an extract of the fruit of the Papaya, Carica papaya L., Caricaceae.",
    "55079",
    "",
    [
      "CAS 84012-30-6"
    ]
  ],
  [
    "ing-cosing-55080",
    "carica-papaya-fruit-juice",
    "Carica Papaya Fruit Juice",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Carica Papaya Fruit Juice is the liquid expressed from the fruits of the Papaya, Carica papaya L., Caricaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55080 • CAS 84012-30-6 • EC 281-675-0. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Carica Papaya Fruit Juice is the liquid expressed from the fruits of the Papaya, Carica papaya L., Caricaceae.",
    "55080",
    "",
    [
      "CAS 84012-30-6"
    ]
  ],
  [
    "ing-cosing-55082",
    "carica-papaya-seed-oil",
    "Carica Papaya Seed Oil",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Carica Papaya Seed Oil is the oil expressed from the seeds of the Papaya, Carica papaya L., Caricaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55082 • CAS 84012-30-6 • EC 281-675-0. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Carica Papaya Seed Oil is the oil expressed from the seeds of the Papaya, Carica papaya L., Caricaceae.",
    "55082",
    "",
    [
      "CAS 84012-30-6"
    ]
  ],
  [
    "ing-cosing-74832",
    "carnitine",
    "Carnitine",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Antistatic, Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antistatic, Cleansing. (1-Propanaminium, 3-carboxy-2-hydroxy-N,N,N-trimethyl-, inner salt (R)-).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74832 • CAS 541-15-1 • EC 208-768-0. Chức năng công bố: Antistatic, Cleansing. Mô tả kỹ thuật: 1-Propanaminium, 3-carboxy-2-hydroxy-N,N,N-trimethyl-, inner salt (R)-.",
    "74832",
    "",
    [
      "CAS 541-15-1"
    ]
  ],
  [
    "ing-cosing-55085",
    "carnitine-hcl",
    "Carnitine Hcl",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (1-Propanaminium, 3-Carboxy-1-, Hydroxyl-N,N,N-Trimethyl-, Chloride).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55085 • CAS 6645-46-1 • EC 229-663-6. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: 1-Propanaminium, 3-Carboxy-1-, Hydroxyl-N,N,N-Trimethyl-, Chloride.",
    "55085",
    "",
    [
      "CAS 6645-46-1"
    ]
  ],
  [
    "ing-cosing-55087",
    "carnosic-acid",
    "Carnosic Acid",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (4a(2H)-Phenantrenecarboxilic Acid, 1,3,4,9,10,10a-Hexahydro-5,6-Dihydroxy- 1,1- Dimethyl-7-(1-Methylethyl)-, (4aR,10aS)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55087 • CAS 3650-09-7. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 4a(2H)-Phenantrenecarboxilic Acid, 1,3,4,9,10,10a-Hexahydro-5,6-Dihydroxy- 1,1- Dimethyl-7-(1-Methylethyl)-, (4aR,10aS)-.",
    "55087",
    "",
    [
      "CAS 3650-09-7"
    ]
  ],
  [
    "ing-cosing-55088",
    "carnosine",
    "Carnosine",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (L-histidine, N-beta-alanyl).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55088 • CAS 305-84-0 • EC 206-169-9. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: L-histidine, N-beta-alanyl.",
    "55088",
    "",
    [
      "CAS 305-84-0"
    ]
  ],
  [
    "ing-cosing-82926",
    "carpinus-laxiflora-stem-extract",
    "Carpinus Laxiflora Stem Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antimicrobial, Antioxidant",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Carpinus Laxiflora Stem Extract is the extract of the stems of Carpinus laxiflora, Betulaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82926 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Carpinus Laxiflora Stem Extract is the extract of the stems of Carpinus laxiflora, Betulaceae.",
    "82926",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82922",
    "carpinus-tschonoskii-stem-extract",
    "Carpinus Tschonoskii Stem Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Astringent",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Carpinus Tschonoskii Stem Extract is the extract of the stems of Carpinus tschonoskii, Betulaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82922 • CAS - • EC -. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Carpinus Tschonoskii Stem Extract is the extract of the stems of Carpinus tschonoskii, Betulaceae.",
    "82922",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88730",
    "carrageenan",
    "Carrageenan",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Carrageenan Carrageenin Chondrus Chondrus Crispus (Carrageenan)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88730 • CAS 9000-07-1 • EC 232-524-2 (I). Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Carrageenan Carrageenin Chondrus Chondrus Crispus (Carrageenan).",
    "88730",
    "",
    [
      "CAS 9000-07-1"
    ]
  ],
  [
    "ing-cosing-94804",
    "carthamus-tinctorius-callus-extract",
    "Carthamus Tinctorius Callus Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antimicrobial, Antioxidant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Carthamus Tinctorius Callus Extract is the extract of the callus of Carthamus tinctorius grown in culture, Asteraceae (Compositae)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #94804 • CAS 223749-52-8 • EC 607-037-7. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Carthamus Tinctorius Callus Extract is the extract of the callus of Carthamus tinctorius grown in culture, Asteraceae (Compositae)..",
    "94804",
    "",
    [
      "CAS 223749-52-8"
    ]
  ],
  [
    "ing-cosing-97700",
    "carthamus-tinctorius-leaf-extract",
    "Carthamus Tinctorius Leaf Extract",
    "Màng lọc chống nắng UV (CosIng)",
    "Antioxidant, Uv Filter",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Uv Filter. (Carthamus Tinctorius Leaf Extract is the extract of the leaves of Carthamus tinctorius, Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #97700 • CAS 223749-52-8 (generic) • EC 607-037-7. Chức năng công bố: Antioxidant, Uv Filter. Mô tả kỹ thuật: Carthamus Tinctorius Leaf Extract is the extract of the leaves of Carthamus tinctorius, Asteraceae..",
    "97700",
    "",
    [
      "CAS 223749-52-8 (generic)"
    ]
  ],
  [
    "ing-cosing-55096",
    "carthamus-tinctorius-seed-oil",
    "Carthamus Tinctorius Seed Oil",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Skin Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (Carthamus Tinctorius Seed Oil is the oily liquid obtained from the seeds of Safflower, Carthamus tinctorius L., Compositae. It consists prin).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #55096 • CAS 8001-23-8 • EC 232-276-5. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: Carthamus Tinctorius Seed Oil is the oily liquid obtained from the seeds of Safflower, Carthamus tinctorius L., Compositae. It consists principally of.",
    "55096",
    "",
    [
      "CAS 8001-23-8"
    ]
  ],
  [
    "ing-cosing-90270",
    "caryocar-brasiliense-fruit-leaf-extract",
    "Caryocar Brasiliense Fruit/Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Caryocar Brasiliense Fruit/Leaf Extract is the extract of the fruit and leaves of Caryocar brasiliense).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #90270 • CAS 394238-03-0. Chức năng công bố: Humectant. Mô tả kỹ thuật: Caryocar Brasiliense Fruit/Leaf Extract is the extract of the fruit and leaves of Caryocar brasiliense..",
    "90270",
    "",
    [
      "CAS 394238-03-0"
    ]
  ],
  [
    "ing-cosing-86890",
    "caryopteris-incana-flower-leaf-stem-extract",
    "Caryopteris Incana Flower/Leaf/Stem Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Hair Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Caryopteris Incana Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of Caryopteris incana, Lamiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86890 • CAS - • EC -. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Caryopteris Incana Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of Caryopteris incana, Lamiaceae.",
    "86890",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88666",
    "cassia-nomame-leaf-stem-powder",
    "Cassia Nomame Leaf/Stem Powder",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Cassia Nomame Leaf/Stem Powder is the powder obtained from the dried, ground leaves and stems of Cassia nomame, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88666 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Cassia Nomame Leaf/Stem Powder is the powder obtained from the dried, ground leaves and stems of Cassia nomame, Fabaceae.",
    "88666",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88662",
    "cassia-obtusifolia-seed-powder",
    "Cassia Obtusifolia Seed Powder",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Cassia Obtusifolia Seed Powder is the powder obtained from the dried, ground seeds of Cassia obtusifolia L. (syn C. Tora L.), Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88662 • CAS 93348-59-5 • EC 297-202-6. Chức năng công bố: Humectant. Mô tả kỹ thuật: Cassia Obtusifolia Seed Powder is the powder obtained from the dried, ground seeds of Cassia obtusifolia L. (syn C. Tora L.), Fabaceae.",
    "88662",
    "",
    [
      "CAS 93348-59-5"
    ]
  ],
  [
    "ing-cosing-87275",
    "castanea-crenata-flower-extract",
    "Castanea Crenata Flower Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Castanea Crenata Flower Extract is the extract obtained from the flowers of the chestnut, Castanea crenata, Fagaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87275 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Castanea Crenata Flower Extract is the extract obtained from the flowers of the chestnut, Castanea crenata, Fagaceae.",
    "87275",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55116",
    "castanea-sativa-leaf-extract",
    "Castanea Sativa Leaf Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning, Soothing",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Soothing. (Castanea Sativa Leaf Extract is an extract of the leaves of the Chestnut, Castanea sativa, Fagaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55116 • CAS 84695-99-8 • EC 283-619-0. Chức năng công bố: Skin Conditioning, Soothing. Mô tả kỹ thuật: Castanea Sativa Leaf Extract is an extract of the leaves of the Chestnut, Castanea sativa, Fagaceae.",
    "55116",
    "",
    [
      "CAS 84695-99-8"
    ]
  ],
  [
    "ing-cosing-82937",
    "castanopsis-cuspidata-stem-extract",
    "Castanopsis Cuspidata Stem Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antimicrobial, Antioxidant",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Castanopsis Cuspidata Stem Extract is the extract of the stems of Castanopsis cuspidata, Fagaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82937 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Castanopsis Cuspidata Stem Extract is the extract of the stems of Castanopsis cuspidata, Fagaceae.",
    "82937",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55308",
    "cedrus-atlantica-bark-extract",
    "Cedrus Atlantica Bark Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming, Skin Conditioning",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming, Skin Conditioning. (Cedrus Atlantica Bark Extract is an extract of the bark of Cedrus atlantica, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/122 (EC 1223/2009).",
    "EU CosIng Ref #55308 • CAS 92201-55-3 • EC 295-985-9 • Annex III/122. Chức năng công bố: Perfuming, Skin Conditioning. Mô tả kỹ thuật: Cedrus Atlantica Bark Extract is an extract of the bark of Cedrus atlantica, Pinaceae.",
    "55308",
    "III/122",
    [
      "CAS 92201-55-3"
    ]
  ],
  [
    "ing-cosing-55309",
    "cedrus-atlantica-bark-oil",
    "Cedrus Atlantica Bark Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Cedrus Atlantica Bark Oil is the volatile oil obtained from the bark of Cedrus atlantica, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/122 (EC 1223/2009).",
    "EU CosIng Ref #55309 • CAS 92201-55-3 / 8000-27-9 • EC 295-985-9 / - • Annex III/122. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Cedrus Atlantica Bark Oil is the volatile oil obtained from the bark of Cedrus atlantica, Pinaceae.",
    "55309",
    "III/122",
    [
      "CAS 92201-55-3 / 8000-27-9"
    ]
  ],
  [
    "ing-cosing-55310",
    "cedrus-atlantica-bark-water",
    "Cedrus Atlantica Bark Water",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming, Skin Conditioning",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming, Skin Conditioning. (Cedrus Atlantica Bark Water is an aqueous solution of the steam distillate obtained from the bark of Cedrus atlantica, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/122 (EC 1223/2009).",
    "EU CosIng Ref #55310 • CAS 92201-55-3 • EC 295-985-9 • Annex III/122. Chức năng công bố: Perfuming, Skin Conditioning. Mô tả kỹ thuật: Cedrus Atlantica Bark Water is an aqueous solution of the steam distillate obtained from the bark of Cedrus atlantica, Pinaceae.",
    "55310",
    "III/122",
    [
      "CAS 92201-55-3"
    ]
  ],
  [
    "ing-cosing-84592",
    "cedrus-atlantica-leaf-extract",
    "Cedrus Atlantica Leaf Extract",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Cedrus Atlantica Leaf Extract is an extract of the leaves of Cedrus atlantica, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/122 (EC 1223/2009).",
    "EU CosIng Ref #84592 • CAS 92201-55-3 • EC 295-985-9 • Annex III/122. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Cedrus Atlantica Leaf Extract is an extract of the leaves of Cedrus atlantica, Pinaceae.",
    "84592",
    "III/122",
    [
      "CAS 92201-55-3"
    ]
  ],
  [
    "ing-cosing-41367",
    "cedrus-atlantica-wood-extract",
    "Cedrus Atlantica Wood Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Cedrus Atlantica Wood Extract is an extract obtained from the wood of the tree, Cedrus atlantica, Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/122 (EC 1223/2009).",
    "EU CosIng Ref #41367 • CAS 92201-55-3 • EC 295-985-9 • Annex III/122. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Cedrus Atlantica Wood Extract is an extract obtained from the wood of the tree, Cedrus atlantica, Pinaceae.",
    "41367",
    "III/122",
    [
      "CAS 92201-55-3"
    ]
  ],
  [
    "ing-cosing-41368",
    "cedrus-atlantica-wood-oil",
    "Cedrus Atlantica Wood Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Cedarwood Oil (Atlas or Moroccan). Cedrus Atlantica Wood Olis is an essential oil obtained from the wood of the tree, Cedrus atlantica, Pina).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/122 (EC 1223/2009).",
    "EU CosIng Ref #41368 • CAS 92201-55-3 • EC 295-985-9 • Annex III/122. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Cedarwood Oil (Atlas or Moroccan). Cedrus Atlantica Wood Olis is an essential oil obtained from the wood of the tree, Cedrus atlantica, Pinaceae.",
    "41368",
    "III/122",
    [
      "CAS 92201-55-3"
    ]
  ],
  [
    "ing-cosing-86087",
    "celastrus-orbiculatus-branch-leaf-extract",
    "Celastrus Orbiculatus Branch/Leaf Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (Celastrus Orbiculatus Branch/Leaf Extract is the extract of the branches and leaves of Celastrus orbiculatus, Celastraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86087 • CAS - • EC -. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: Celastrus Orbiculatus Branch/Leaf Extract is the extract of the branches and leaves of Celastrus orbiculatus, Celastraceae.",
    "86087",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55314",
    "cellulase",
    "Cellulase",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Keratolytic, Oral Care",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Keratolytic, Oral Care. (Cellulase is an enzyme that hydrolyzes cellulose).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55314 • CAS 9037-40-5 / 9012-54-8 • EC 232-734-4 / 232-734-4. Chức năng công bố: Keratolytic, Oral Care. Mô tả kỹ thuật: Cellulase is an enzyme that hydrolyzes cellulose.",
    "55314",
    "",
    [
      "CAS 9037-40-5 / 9012-54-8"
    ]
  ],
  [
    "ing-cosing-32480",
    "cellulose",
    "Cellulose",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Absorbent, Bulking",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent, Bulking. (Cellulose).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32480 • CAS 9004-34-6 • EC 232-674-9. Chức năng công bố: Absorbent, Bulking. Mô tả kỹ thuật: Cellulose.",
    "32480",
    "",
    [
      "CAS 9004-34-6"
    ]
  ],
  [
    "ing-cosing-82407",
    "celosia-cristata-extract",
    "Celosia Cristata Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Celosia Cristata Extract is the extract of the whole plant, Celosia cristata, Amaranthaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82407 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Celosia Cristata Extract is the extract of the whole plant, Celosia cristata, Amaranthaceae.",
    "82407",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83832",
    "centella-asiatica-flower-leaf-stem-extract",
    "Centella Asiatica Flower/Leaf/Stem Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Centella Asiatica Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of the Hydrocotyl, Centella asiatica L., Apiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83832 • CAS 84696-21-9 • EC 283-640-5. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Centella Asiatica Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of the Hydrocotyl, Centella asiatica L., Apiaceae.",
    "83832",
    "",
    [
      "CAS 84696-21-9"
    ]
  ],
  [
    "ing-cosing-88130",
    "centella-asiatica-leaf-cell-culture-extract",
    "Centella Asiatica Leaf Cell Culture Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Antioxidant, Skin Protecting",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Centella Asiatica Leaf Cell Culture Extract is the extract of a culture of the leaf cells of the Hydrocotyl, Centella asiatica L., Apiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88130 • CAS 84696-21-9 • EC 283-640-5. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Centella Asiatica Leaf Cell Culture Extract is the extract of a culture of the leaf cells of the Hydrocotyl, Centella asiatica L., Apiaceae.",
    "88130",
    "",
    [
      "CAS 84696-21-9"
    ]
  ],
  [
    "ing-cosing-55319",
    "centella-asiatica-leaf-extract",
    "Centella Asiatica Leaf Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Centella Asiatica Leaf Extract is an extract of the leaves of the Hydrocotyl, Centella asiatica L., Apiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55319 • CAS 84696-21-9 • EC 283-640-5. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Centella Asiatica Leaf Extract is an extract of the leaves of the Hydrocotyl, Centella asiatica L., Apiaceae.",
    "55319",
    "",
    [
      "CAS 84696-21-9"
    ]
  ],
  [
    "ing-cosing-99606",
    "centella-asiatica-leaf-stem-extract",
    "Centella Asiatica Leaf/Stem Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning - Humectant",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Humectant. (Centella Asiatica Leaf/Stem Extract is the extract of the leaves and stems of Centella asiatica).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #99606 • CAS 84696-21-9 (generic) • EC 283-640-5. Chức năng công bố: Skin Conditioning - Humectant. Mô tả kỹ thuật: Centella Asiatica Leaf/Stem Extract is the extract of the leaves and stems of Centella asiatica..",
    "99606",
    "",
    [
      "CAS 84696-21-9 (generic)"
    ]
  ],
  [
    "ing-cosing-86673",
    "centella-asiatica-meristem-cell-culture",
    "Centella Asiatica Meristem Cell Culture",
    "Hoạt chất làm dịu da (CosIng)",
    "Antioxidant, Skin Protecting",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Centella Asiatica Meristem Cell Culture is a suspension of the cultured meristem cells of Hydrocotyl, Centella asiatica L., Apiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86673 • CAS 84696-21-9 • EC 283-640-5. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Centella Asiatica Meristem Cell Culture is a suspension of the cultured meristem cells of Hydrocotyl, Centella asiatica L., Apiaceae.",
    "86673",
    "",
    [
      "CAS 84696-21-9"
    ]
  ],
  [
    "ing-cosing-75078",
    "cera-microcristallina",
    "Cera Microcristallina",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Binding, Emulsion Stabilising",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Emulsion Stabilising. (Microcristallina Cera Microcrystalline Wax (U.S.)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75078 • CAS 63231-60-7/64742-42-3 • EC 264-038-1/265-144-0. Chức năng công bố: Binding, Emulsion Stabilising. Mô tả kỹ thuật: Microcristallina Cera Microcrystalline Wax (U.S.).",
    "75078",
    "",
    [
      "CAS 63231-60-7/64742-42-3"
    ]
  ],
  [
    "ing-cosing-96260",
    "ceramide-1",
    "Ceramide 1",
    "Thành phần điều hòa da (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Ceramide 1 (Retired) is the N-acylated phytosphingosine having the erythro structure that conforms generally to the formula, where n has a v).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96260. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Ceramide 1 (Retired) is the N-acylated phytosphingosine having the erythro structure that conforms generally to the formula, where n has a value rangi.",
    "96260",
    "",
    []
  ],
  [
    "ing-cosing-96266",
    "ceramide-6-ii",
    "Ceramide 6 II",
    "Thành phần điều hòa da (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Ceramide 6 II (Retired) is the N-acylated phytosphingosine having the erythro structure that conforms generally to the formula, where m has).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96266. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Ceramide 6 II (Retired) is the N-acylated phytosphingosine having the erythro structure that conforms generally to the formula, where m has a value ra.",
    "96266",
    "",
    []
  ],
  [
    "ing-cosing-95071",
    "ceramide-ng-dilaurate",
    "Ceramide Ng Dilaurate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Hair Conditioning, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Humectant. (Dodecanoic acid, 1,1'-[(1R,2S)-2-[(1-oxooctadecyl)amino]-1-pentadecyl-1,3-propanediyl] ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #95071 • CAS 1219613-01-0. Chức năng công bố: Hair Conditioning, Humectant. Mô tả kỹ thuật: Dodecanoic acid, 1,1'-[(1R,2S)-2-[(1-oxooctadecyl)amino]-1-pentadecyl-1,3-propanediyl] ester.",
    "95071",
    "",
    [
      "CAS 1219613-01-0"
    ]
  ],
  [
    "ing-cosing-55323",
    "ceramium-rubrum-extract",
    "Ceramium Rubrum Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Ceramium Rubrum Extract is an extract of the Alga, Ceramium rubrum, Aristolochiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55323 • CAS 94891-16-4 • EC 305-615-0. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Ceramium Rubrum Extract is an extract of the Alga, Ceramium rubrum, Aristolochiaceae.",
    "55323",
    "",
    [
      "CAS 94891-16-4"
    ]
  ],
  [
    "ing-cosing-82813",
    "cereus-grandiflorus-extract",
    "Cereus Grandiflorus Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Astringent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Cereus Grandiflorus Extract is an extract of the whole plant of the Cactus, Cereus grandiflorus, Cactaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82813 • CAS 8007-78-1 • EC 232-364-3. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Cereus Grandiflorus Extract is an extract of the whole plant of the Cactus, Cereus grandiflorus, Cactaceae.",
    "82813",
    "",
    [
      "CAS 8007-78-1"
    ]
  ],
  [
    "ing-cosing-89864",
    "cereus-grandiflorus-seed-powder",
    "Cereus Grandiflorus Seed Powder",
    "Chất chống oxy hóa công thức (CosIng)",
    "Absorbent, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent, Antioxidant. (Cereus Grandiflorus (Cactus) Seed Powder is the dried, ground powder obtained from the seeds of Cereus grandiflorus).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89864 • CAS 8007-78-1 • EC 232-364-3 (I). Chức năng công bố: Absorbent, Antioxidant. Mô tả kỹ thuật: Cereus Grandiflorus (Cactus) Seed Powder is the dried, ground powder obtained from the seeds of Cereus grandiflorus.",
    "89864",
    "",
    [
      "CAS 8007-78-1"
    ]
  ],
  [
    "ing-cosing-32506",
    "ceria-silica",
    "Ceria/Silica",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (Carbonic acid, cerium (3+) salt, calcination products with silica).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32506 • CAS 243133-71-3. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: Carbonic acid, cerium (3+) salt, calcination products with silica.",
    "32506",
    "",
    [
      "CAS 243133-71-3"
    ]
  ],
  [
    "ing-cosing-32507",
    "ceria-silica-talc",
    "Ceria/Silica Talc",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (Carbonic acid, cerium (3+) salt, calcination products with silica and talc (Mg3Al2(SiO3)4)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32507 • CAS 243133-70-2. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: Carbonic acid, cerium (3+) salt, calcination products with silica and talc (Mg3Al2(SiO3)4).",
    "32507",
    "",
    [
      "CAS 243133-70-2"
    ]
  ],
  [
    "ing-cosing-32509",
    "cetalkonium-chloride",
    "Cetalkonium Chloride",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Antimicrobial, Antistatic",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antistatic. (Benzenemethanaminium, N-hexadecyl-N,N-dimethyl, chloride).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/65 V/54 (EC 1223/2009).",
    "EU CosIng Ref #32509 • CAS 122-18-9 • EC 204-526-3 • Annex III/65 V/54. Chức năng công bố: Antimicrobial, Antistatic. Mô tả kỹ thuật: Benzenemethanaminium, N-hexadecyl-N,N-dimethyl, chloride.",
    "32509",
    "III/65 V/54",
    [
      "CAS 122-18-9"
    ]
  ],
  [
    "ing-cosing-32510",
    "cetearalkonium-bromide",
    "Cetearalkonium Bromide",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Antimicrobial, Antistatic",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antistatic. (Benzenemethanaminium, N,N-dimethyl-N-(C16-18-alkyl)-, bromide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/65 V/54 (EC 1223/2009).",
    "EU CosIng Ref #32510 • Annex III/65 V/54. Chức năng công bố: Antimicrobial, Antistatic. Mô tả kỹ thuật: Benzenemethanaminium, N,N-dimethyl-N-(C16-18-alkyl)-, bromide.",
    "32510",
    "III/65 V/54",
    []
  ],
  [
    "ing-cosing-75097",
    "ceteareth-12",
    "Ceteareth-12",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (C16-18 alcohols, ethoxylated (12 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75097 • CAS 68439-49-6. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: C16-18 alcohols, ethoxylated (12 mol EO average molar ratio).",
    "75097",
    "",
    [
      "CAS 68439-49-6"
    ]
  ],
  [
    "ing-cosing-75108",
    "ceteareth-25",
    "Ceteareth-25",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Surfactant - Cleansing. (C16-18 alcohols, ethoxylated (25 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75108 • CAS 68439-49-6. Chức năng công bố: Cleansing, Surfactant - Cleansing. Mô tả kỹ thuật: C16-18 alcohols, ethoxylated (25 mol EO average molar ratio).",
    "75108",
    "",
    [
      "CAS 68439-49-6"
    ]
  ],
  [
    "ing-cosing-32544",
    "ceteareth-60-myristyl-glycol",
    "Ceteareth-60 Myristyl Glycol",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl),.alpha.-(2-hydroxytetradecyl),.omega.-C16-18-alkyloxy-, (60 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #32544 • CAS 243133-67-7. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl),.alpha.-(2-hydroxytetradecyl),.omega.-C16-18-alkyloxy-, (60 mol EO average molar ratio).",
    "32544",
    "",
    [
      "CAS 243133-67-7"
    ]
  ],
  [
    "ing-cosing-32549",
    "ceteartrimonium-chloride",
    "Ceteartrimonium Chloride",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antistatic, Hair Conditioning",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (Quaternary ammonium compounds, C16-18-alkyltrimethyl, chlorides).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/44 của EU CosIng.",
    "EU CosIng Ref #32549 • CAS 68002-62-0 • EC 268-075-4 • Annex V/44. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: Quaternary ammonium compounds, C16-18-alkyltrimethyl, chlorides.",
    "32549",
    "V/44",
    [
      "CAS 68002-62-0"
    ]
  ],
  [
    "ing-cosing-75136",
    "cetearyl-ethylhexanoate",
    "Cetearyl Ethylhexanoate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Hexanoic acid, 2-ethyl-, C16-18-alkyl esters).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75136 • CAS 90411-68-0 • EC 291-445-1. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Hexanoic acid, 2-ethyl-, C16-18-alkyl esters.",
    "75136",
    "",
    [
      "CAS 90411-68-0"
    ]
  ],
  [
    "ing-cosing-75137",
    "cetearyl-glucoside",
    "Cetearyl Glucoside",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (D-Glucopyranose, C16-18 alkyl glycosides).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75137 • CAS 246159-33-1. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: D-Glucopyranose, C16-18 alkyl glycosides.",
    "75137",
    "",
    [
      "CAS 246159-33-1"
    ]
  ],
  [
    "ing-cosing-75138",
    "cetearyl-isononanoate",
    "Cetearyl Isononanoate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Isononanoic acid, C16-18-alkyl esters).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75138 • CAS 111937-03-2. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Isononanoic acid, C16-18-alkyl esters.",
    "75138",
    "",
    [
      "CAS 111937-03-2"
    ]
  ],
  [
    "ing-cosing-75150",
    "ceteth-20",
    "Ceteth-20",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Surfactant - Cleansing. (Poly(oxy-1,2-ethanediyl), .alpha.-hexadecyl-.omega.-hydroxy- (20 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75150 • CAS 9004-95-9. Chức năng công bố: Cleansing, Surfactant - Cleansing. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-hexadecyl-.omega.-hydroxy- (20 mol EO average molar ratio).",
    "75150",
    "",
    [
      "CAS 9004-95-9"
    ]
  ],
  [
    "ing-cosing-32588",
    "cetraria-islandica-extract",
    "Cetraria Islandica Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Cleansing, Skin Conditioning - Emollient",
    "soothing",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Skin Conditioning - Emollient. (Cetraria Islandica Extract is an extract of the Iceland moss, Cetraria islandica, Parmeliaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #32588 • CAS 84776-25-0 • EC 283-950-0. Chức năng công bố: Cleansing, Skin Conditioning - Emollient. Mô tả kỹ thuật: Cetraria Islandica Extract is an extract of the Iceland moss, Cetraria islandica, Parmeliaceae.",
    "32588",
    "",
    [
      "CAS 84776-25-0"
    ]
  ],
  [
    "ing-cosing-32589",
    "cetrimonium-bromide",
    "Cetrimonium Bromide",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antimicrobial, Antistatic",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antistatic. (1-Hexadecanaminium, N,N,N-trimethyl-, bromide).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/44 của EU CosIng.",
    "EU CosIng Ref #32589 • CAS 57-09-0 • EC 200-311-3 • Annex V/44. Chức năng công bố: Antimicrobial, Antistatic. Mô tả kỹ thuật: 1-Hexadecanaminium, N,N,N-trimethyl-, bromide.",
    "32589",
    "V/44",
    [
      "CAS 57-09-0"
    ]
  ],
  [
    "ing-cosing-32590",
    "cetrimonium-chloride",
    "Cetrimonium Chloride",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antimicrobial, Antistatic",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antistatic. (1-Hexadecanaminium, N,N,N-trimethyl-, chloride).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/44 của EU CosIng.",
    "EU CosIng Ref #32590 • CAS 112-02-7 • EC 203-928-6 • Annex V/44. Chức năng công bố: Antimicrobial, Antistatic. Mô tả kỹ thuật: 1-Hexadecanaminium, N,N,N-trimethyl-, chloride.",
    "32590",
    "V/44",
    [
      "CAS 112-02-7"
    ]
  ],
  [
    "ing-cosing-92003",
    "cetyl-diglyceryl-tris-trimethylsiloxy-silylethyl-dimethicone",
    "Cetyl Diglyceryl Tris(trimethylsiloxy)silylethyl Dimethicone",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Emulsion Stabilising, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Surfactant - Cleansing. (Siloxanes and Silicones, cetyl Me, 3-[3-(2,3-dihydroxypropoxy)-2-hydroxypropoxy]propyl Me, di-Me, Me 2-[3,3,3-trimethyl-1,1-bis[(trimethylsi).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #92003 • CAS 1466529-58-7. Chức năng công bố: Emulsion Stabilising, Surfactant - Cleansing. Mô tả kỹ thuật: Siloxanes and Silicones, cetyl Me, 3-[3-(2,3-dihydroxypropoxy)-2-hydroxypropoxy]propyl Me, di-Me, Me 2-[3,3,3-trimethyl-1,1-bis[(trimethylsilyl)oxy]-1.",
    "92003",
    "",
    [
      "CAS 1466529-58-7"
    ]
  ],
  [
    "ing-cosing-32600",
    "cetyl-dimethicone",
    "Cetyl Dimethicone",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (Siloxanes and silicones, hexadecyl methyl, dimethyl).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32600 • CAS 191044-49-2. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: Siloxanes and silicones, hexadecyl methyl, dimethyl.",
    "32600",
    "",
    [
      "CAS 191044-49-2"
    ]
  ],
  [
    "ing-cosing-74954",
    "cetyl-esters",
    "Cetyl Esters",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (The complex reaction product of blended acids and blended alcohols which simulates the composition of natural spermaceti. It consists primar).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74954. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: The complex reaction product of blended acids and blended alcohols which simulates the composition of natural spermaceti. It consists primarily of myr.",
    "74954",
    "",
    []
  ],
  [
    "ing-cosing-74961",
    "cetyl-lactate",
    "Cetyl Lactate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Hexadecyl 2-hydroxypropanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74961 • CAS 35274-05-6 • EC 252-478-7. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Hexadecyl 2-hydroxypropanoate.",
    "74961",
    "",
    [
      "CAS 35274-05-6"
    ]
  ],
  [
    "ing-cosing-74965",
    "cetyl-palmitate",
    "Cetyl Palmitate",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Skin Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (Hexadecyl hexadecanoate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #74965 • CAS 540-10-3 • EC 208-736-6. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: Hexadecyl hexadecanoate.",
    "74965",
    "",
    [
      "CAS 540-10-3"
    ]
  ],
  [
    "ing-cosing-55251",
    "cetyl-peg-ppg-10-1-dimethicone",
    "Cetyl PEG/Ppg-10/1 Dimethicone",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Surfactant - Cleansing. (Cetyl PEG/PPG-10/1 Dimethicone is the copolymer of Cetyl Dimethicone and an alkoxylated derivative of Dimethicone containing an average of 1).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #55251. Chức năng công bố: Skin Conditioning, Surfactant - Cleansing. Mô tả kỹ thuật: Cetyl PEG/PPG-10/1 Dimethicone is the copolymer of Cetyl Dimethicone and an alkoxylated derivative of Dimethicone containing an average of 10 moles of.",
    "55251",
    "",
    []
  ],
  [
    "ing-cosing-75045",
    "cetyl-ricinoleate",
    "Cetyl Ricinoleate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (9-Octadecenoic acid, 12-hydroxy-, hexadecyl ester [R-(Z)]-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75045 • CAS 10401-55-5 • EC 233-864-4. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: 9-Octadecenoic acid, 12-hydroxy-, hexadecyl ester [R-(Z)]-.",
    "75045",
    "",
    [
      "CAS 10401-55-5"
    ]
  ],
  [
    "ing-cosing-32624",
    "cetyl-pg-hydroxyethyl-decanamide",
    "Cetyl-pg Hydroxyethyl Decanamide",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Skin Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Decanamide, N-(2-hydroxyethyl)-N-(3-hexadecyloxy-2-hydroxypropyl)-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #32624 • CAS 143378-76-1 • Annex III/60. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Decanamide, N-(2-hydroxyethyl)-N-(3-hexadecyloxy-2-hydroxypropyl)-.",
    "32624",
    "III/60",
    [
      "CAS 143378-76-1"
    ]
  ],
  [
    "ing-cosing-32625",
    "cetyl-pg-hydroxyethyl-palmitamide",
    "Cetyl-pg Hydroxyethyl Palmitamide",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Skin Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Hexadecanamide, N-(2-hydroxyethyl)-N-(3-hexadecyloxy-2-hydroxypropyl)-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #32625 • CAS 110483-07-3 • Annex III/60. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Hexadecanamide, N-(2-hydroxyethyl)-N-(3-hexadecyloxy-2-hydroxypropyl)-.",
    "32625",
    "III/60",
    [
      "CAS 110483-07-3"
    ]
  ],
  [
    "ing-cosing-32622",
    "cetylamine-hydrofluoride",
    "Cetylamine Hydrofluoride",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antiplaque, Oral Care",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antiplaque, Oral Care. (Hexadecylamine hydrofluoride).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/36 (EC 1223/2009).",
    "EU CosIng Ref #32622 • CAS 3151-59-5 • EC 221-588-7 • Annex III/36. Chức năng công bố: Antiplaque, Oral Care. Mô tả kỹ thuật: Hexadecylamine hydrofluoride.",
    "32622",
    "III/36",
    [
      "CAS 3151-59-5"
    ]
  ],
  [
    "ing-cosing-55288",
    "chaenomeles-sinensis-fruit-extract",
    "Chaenomeles Sinensis Fruit Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Astringent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Chaenomeles Sinensis Fruit Extract is the extract derived from the fruit of Chaenomeles sinensis, Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55288 • CAS - • EC -. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Chaenomeles Sinensis Fruit Extract is the extract derived from the fruit of Chaenomeles sinensis, Rosaceae.",
    "55288",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-93058",
    "chamaecyparis-obtusa-branch-leaf-extract",
    "Chamaecyparis Obtusa Branch/Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Chamaecyparis Obtusa Branch/Leaf Extract is the extract of the branches and leaves of Chamaecyparis obtusa, Cupressaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93058 • CAS 91745-97-0 • EC 294-769-1. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Chamaecyparis Obtusa Branch/Leaf Extract is the extract of the branches and leaves of Chamaecyparis obtusa, Cupressaceae..",
    "93058",
    "",
    [
      "CAS 91745-97-0"
    ]
  ],
  [
    "ing-cosing-75057",
    "chamomilla-recutita-flower-oil",
    "Chamomilla Recutita Flower Oil",
    "Tinh dầu thơm thực vật (CosIng)",
    "Fragrance, Skin Conditioning",
    "essential_oil",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (Chamomilla Recutita Flower Oil is the volatile oil distilled from the dried flower heads of the Matricaria recutita, syn. Chamomilla recutit).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75057 • CAS 8002-66-2 • EC -. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: Chamomilla Recutita Flower Oil is the volatile oil distilled from the dried flower heads of the Matricaria recutita, syn. Chamomilla recutita (L.), Co.",
    "75057",
    "",
    [
      "CAS 8002-66-2"
    ]
  ],
  [
    "ing-cosing-55298",
    "charcoal-powder",
    "Charcoal Powder",
    "Khoáng chất thấm dầu / Tạo ráo (CosIng)",
    "Abrasive, Absorbent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Absorbent. (Charcoal Powder is the dried, carbonaceous material obtained from the heating of organic substances).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55298 • CAS 16291-96-6 ; 7440-44-0 (generic) • EC 240-383-3. Chức năng công bố: Abrasive, Absorbent. Mô tả kỹ thuật: Charcoal Powder is the dried, carbonaceous material obtained from the heating of organic substances.",
    "55298",
    "",
    [
      "CAS 16291-96-6 ; 7440-44-0 (generic)"
    ]
  ],
  [
    "ing-cosing-32645",
    "chitosan-ascorbate",
    "Chitosan Ascorbate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Film Forming. (L-Ascorbic acid, compounds with chitosan).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32645 • CAS 135322-32-6. Chức năng công bố: Antioxidant, Film Forming. Mô tả kỹ thuật: L-Ascorbic acid, compounds with chitosan.",
    "32645",
    "",
    [
      "CAS 135322-32-6"
    ]
  ],
  [
    "ing-cosing-74973",
    "chitosan-pca",
    "Chitosan PCA",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Film Forming, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Humectant. (Chitosan, pyrrolidonecarboxylic acid salt).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74973 • CAS 117522-93-7. Chức năng công bố: Film Forming, Humectant. Mô tả kỹ thuật: Chitosan, pyrrolidonecarboxylic acid salt.",
    "74973",
    "",
    [
      "CAS 117522-93-7"
    ]
  ],
  [
    "ing-cosing-32650",
    "chitosan-salicylate",
    "Chitosan Salicylate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Film Forming. (Chitosan, 2-hydroxybenzoate (salt)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32650 • CAS 84563-67-7. Chức năng công bố: Antioxidant, Film Forming. Mô tả kỹ thuật: Chitosan, 2-hydroxybenzoate (salt).",
    "32650",
    "",
    [
      "CAS 84563-67-7"
    ]
  ],
  [
    "ing-cosing-98004",
    "chitosan-trimonium-chloride",
    "Chitosan Trimonium Chloride",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Chitosan Trimonium Chloride is the quaternary ammonium salt of Chitosan quaternized by 3-chloro-2-hydroxypropyltrimethylammonium chloride).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #98004 • CAS 84777-99-1. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Chitosan Trimonium Chloride is the quaternary ammonium salt of Chitosan quaternized by 3-chloro-2-hydroxypropyltrimethylammonium chloride.",
    "98004",
    "",
    [
      "CAS 84777-99-1"
    ]
  ],
  [
    "ing-cosing-55258",
    "chloramine-t",
    "Chloramine T",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antimicrobial",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antimicrobial. (Benzenesulfonamide, N-chloro-4-methyl-, sodium salt).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/5 (EC 1223/2009).",
    "EU CosIng Ref #55258 • CAS 127-65-1 • EC 204-854-7 • Annex III/5. Chức năng công bố: Antimicrobial. Mô tả kỹ thuật: Benzenesulfonamide, N-chloro-4-methyl-, sodium salt.",
    "55258",
    "III/5",
    [
      "CAS 127-65-1"
    ]
  ],
  [
    "ing-cosing-32657",
    "chlorhexidine",
    "Chlorhexidine",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antimicrobial, Oral Care",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Oral Care. (2,4,11,13-Tetraazatetradecanediimidamide, N,N''-bis(4-chlorophenyl)-3,12-diimino-; Biguanide, 1,1'-hexamethylenebis(5-(p-chlorophenyl)-).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/42 của EU CosIng.",
    "EU CosIng Ref #32657 • CAS 55-56-1 • EC 200-238-7 • Annex V/42. Chức năng công bố: Antimicrobial, Oral Care. Mô tả kỹ thuật: 2,4,11,13-Tetraazatetradecanediimidamide, N,N''-bis(4-chlorophenyl)-3,12-diimino-; Biguanide, 1,1'-hexamethylenebis(5-(p-chlorophenyl)-.",
    "32657",
    "V/42",
    [
      "CAS 55-56-1"
    ]
  ],
  [
    "ing-cosing-32658",
    "chlorhexidine-diacetate",
    "Chlorhexidine Diacetate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antimicrobial, Oral Care",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Oral Care. (N,N'-bis(4-Chlorophenyl)-3,12-diimino-2,4,11,13-tetraazatetradecanediamidine di(acetate)).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/42 của EU CosIng.",
    "EU CosIng Ref #32658 • CAS 56-95-1 • EC 200-302-4 • Annex V/42. Chức năng công bố: Antimicrobial, Oral Care. Mô tả kỹ thuật: N,N'-bis(4-Chlorophenyl)-3,12-diimino-2,4,11,13-tetraazatetradecanediamidine di(acetate).",
    "32658",
    "V/42",
    [
      "CAS 56-95-1"
    ]
  ],
  [
    "ing-cosing-32659",
    "chlorhexidine-digluconate",
    "Chlorhexidine Digluconate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antimicrobial, Oral Care",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Oral Care. (D-Gluconic acid, compound with N,N''-bis(4-chlorophenyl)-3,12-diimino-2,4,11,13-tetraazatetradecanediamidine (2:1)).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/42 của EU CosIng.",
    "EU CosIng Ref #32659 • CAS 18472-51-0 • EC 242-354-0 • Annex V/42. Chức năng công bố: Antimicrobial, Oral Care. Mô tả kỹ thuật: D-Gluconic acid, compound with N,N''-bis(4-chlorophenyl)-3,12-diimino-2,4,11,13-tetraazatetradecanediamidine (2:1).",
    "32659",
    "V/42",
    [
      "chlorhexidine gluconate",
      "CAS 18472-51-0"
    ]
  ],
  [
    "ing-cosing-32660",
    "chlorhexidine-dihydrochloride",
    "Chlorhexidine Dihydrochloride",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antimicrobial, Oral Care",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Oral Care. (N,N'-bis(4-Chlorophenyl)-3,12-diimino-2,4,11,13-tetraazatetradecanediamidine dihydrochloride).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/42 của EU CosIng.",
    "EU CosIng Ref #32660 • CAS 3697-42-5 • EC 223-026-6 • Annex V/42. Chức năng công bố: Antimicrobial, Oral Care. Mô tả kỹ thuật: N,N'-bis(4-Chlorophenyl)-3,12-diimino-2,4,11,13-tetraazatetradecanediamidine dihydrochloride.",
    "32660",
    "V/42",
    [
      "chlorhexidine hydrochloride",
      "CAS 3697-42-5"
    ]
  ],
  [
    "ing-cosing-32661",
    "chloroacetamide",
    "Chloroacetamide",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Preservative",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Preservative. (2-Chloroacetamide).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/1387 (EC 1223/2009).",
    "EU CosIng Ref #32661 • CAS 79-07-2 • EC 201-174-2 • Annex II/1387. Chức năng công bố: Preservative. Mô tả kỹ thuật: 2-Chloroacetamide.",
    "32661",
    "II/1387",
    [
      "CAS 79-07-2"
    ]
  ],
  [
    "ing-cosing-83267",
    "chloroacetic-acid",
    "Chloroacetic Acid",
    "Thành phần điều hòa da (CosIng)",
    "Keratolytic",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Keratolytic.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83267 • CAS 79-11-8 • EC 201-178-4. Chức năng công bố: Keratolytic.",
    "83267",
    "",
    [
      "CAS 79-11-8"
    ]
  ],
  [
    "ing-cosing-32662",
    "chlorobutanol",
    "Chlorobutanol",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (1,1,1-Trichloro-2-methyl-2-propanol).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/11 của EU CosIng.",
    "EU CosIng Ref #32662 • CAS 57-15-8 • EC 200-317-6 • Annex V/11. Chức năng công bố: Preservative. Mô tả kỹ thuật: 1,1,1-Trichloro-2-methyl-2-propanol.",
    "32662",
    "V/11",
    [
      "CAS 57-15-8"
    ]
  ],
  [
    "ing-cosing-82519",
    "chloroethyl-pca",
    "Chloroethyl PCA",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Proline, 5-Oxo-, 2-Chloroethyl Ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82519 • CAS 159852-64-9 • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Proline, 5-Oxo-, 2-Chloroethyl Ester.",
    "82519",
    "",
    [
      "CAS 159852-64-9"
    ]
  ],
  [
    "ing-cosing-74986",
    "chlorogenic-acids",
    "Chlorogenic Acids",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (5-O-(3,4-dihydroxycinnamoyl)-L-quinic acid; 3-[[3-(3,4-dihydroxyphenyl)-1-oxo-2-propenyl]oxy]-1,4,5-trihydroxycyclohexanecarboxylic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #74986 • CAS 327-97-9 / 72690-58-5 • EC 206-325-6 / -. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: 5-O-(3,4-dihydroxycinnamoyl)-L-quinic acid; 3-[[3-(3,4-dihydroxyphenyl)-1-oxo-2-propenyl]oxy]-1,4,5-trihydroxycyclohexanecarboxylic acid.",
    "74986",
    "",
    [
      "CAS 327-97-9 / 72690-58-5"
    ]
  ],
  [
    "ing-cosing-32664",
    "chlorophene",
    "Chlorophene",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Antimicrobial, Preservative",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Preservative. (Phenol, 4-chloro-2-(phenylmethyl)-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/1602 (EC 1223/2009).",
    "EU CosIng Ref #32664 • CAS 120-32-1 • EC 204-385-8 • Annex II/1602. Chức năng công bố: Antimicrobial, Preservative. Mô tả kỹ thuật: Phenol, 4-chloro-2-(phenylmethyl)-.",
    "32664",
    "II/1602",
    [
      "clorofene",
      "CAS 120-32-1"
    ]
  ],
  [
    "ing-cosing-86116",
    "chlorophora-tinctoria-wood-extract",
    "Chlorophora Tinctoria Wood Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Abrasive, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Antioxidant. (Chlorophora Tinctoria Wood Extract is the extract of the wood of Chlorophora tinctoria (L.), Moraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86116 • CAS 85408-56-6 • EC 287-017-9. Chức năng công bố: Abrasive, Antioxidant. Mô tả kỹ thuật: Chlorophora Tinctoria Wood Extract is the extract of the wood of Chlorophora tinctoria (L.), Moraceae.",
    "86116",
    "",
    [
      "CAS 85408-56-6"
    ]
  ],
  [
    "ing-cosing-92350",
    "chlorophyllin-copper-complex",
    "Chlorophyllin-copper Complex",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Colorant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Colorant. (Chlorophyl Cu Complex,Chlorophyllin, Copper Sodium Complex,CI 75810,Copper Sodium Chlorophyllin,Natural Green 3,Potassium Sodium Copper Chlo).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #92350 • CAS 11006-34-1 • EC 234-242-5. Chức năng công bố: Antioxidant, Colorant. Mô tả kỹ thuật: Chlorophyl Cu Complex,Chlorophyllin, Copper Sodium Complex,CI 75810,Copper Sodium Chlorophyllin,Natural Green 3,Potassium Sodium Copper Chlorophyllin,.",
    "92350",
    "",
    [
      "CAS 11006-34-1"
    ]
  ],
  [
    "ing-cosing-32666",
    "chloroxylenol",
    "Chloroxylenol",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antimicrobial, Deodorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Deodorant. (Phenol, 4-chloro-3,5-dimethyl-).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/26 của EU CosIng.",
    "EU CosIng Ref #32666 • CAS 88-04-0 / 1321-23-9 • EC 201-793-8 / 215-316-6 • Annex V/26. Chức năng công bố: Antimicrobial, Deodorant. Mô tả kỹ thuật: Phenol, 4-chloro-3,5-dimethyl-.",
    "32666",
    "V/26",
    [
      "CAS 88-04-0 / 1321-23-9"
    ]
  ],
  [
    "ing-cosing-83223",
    "choerospondias-axillaris-leaf-extract",
    "Choerospondias Axillaris Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Choerospondias Axillaris Leaf Extract is the extract of the leaves of Choerospondias axillaris, Anacardiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83223 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Choerospondias Axillaris Leaf Extract is the extract of the leaves of Choerospondias axillaris, Anacardiaceae.",
    "83223",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-84502",
    "cholecalciferol",
    "Cholecalciferol",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Oral Care, Skin Conditioning - Miscellaneous",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Oral Care, Skin Conditioning - Miscellaneous.",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/335 (EC 1223/2009).",
    "EU CosIng Ref #84502 • CAS 67-97-0 • EC 200-673-2 • Annex II/335. Chức năng công bố: Oral Care, Skin Conditioning - Miscellaneous.",
    "84502",
    "II/335",
    [
      "CAS 67-97-0"
    ]
  ],
  [
    "ing-cosing-85095",
    "choline-chloride",
    "Choline Chloride",
    "Chất hút ẩm / Giữ ẩm da (CosIng) [Cấm EU Annex II]",
    "Humectant, Skin Conditioning",
    "humectant",
    "high",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning.",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/168 (EC 1223/2009).",
    "EU CosIng Ref #85095 • CAS 67-48-1 • EC 200-655-4 • Annex II/168. Chức năng công bố: Humectant, Skin Conditioning.",
    "85095",
    "II/168",
    [
      "CAS 67-48-1"
    ]
  ],
  [
    "ing-cosing-75010",
    "chondrus-crispus-extract",
    "Chondrus Crispus Extract",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Skin Conditioning, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Viscosity Controlling. (Chondrus Crispus Extract is an extract of the carrageenan, Chondrus crispus, Gigartinaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75010 • CAS 244023-79-8 • EC -. Chức năng công bố: Skin Conditioning, Viscosity Controlling. Mô tả kỹ thuật: Chondrus Crispus Extract is an extract of the carrageenan, Chondrus crispus, Gigartinaceae.",
    "75010",
    "",
    [
      "CAS 244023-79-8"
    ]
  ],
  [
    "ing-cosing-82324",
    "chrysanthellum-indicum-flower-water",
    "Chrysanthellum Indicum Flower Water",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antimicrobial, Antioxidant",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Chrysanthellum Indicum Flower Water is an aqueous solution of the steam distillates obtained from the flowers of Chrysanthellum indicum, Ast).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82324 • CAS - • EC -. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Chrysanthellum Indicum Flower Water is an aqueous solution of the steam distillates obtained from the flowers of Chrysanthellum indicum, Asteraceae.",
    "82324",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55275",
    "chrysanthemum-boreale-flower-extract",
    "Chrysanthemum Boreale Flower Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Chrysanthemum Boreale Flower Extract is the extract of the flowers of Chrysanthemum boreale, Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55275 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Chrysanthemum Boreale Flower Extract is the extract of the flowers of Chrysanthemum boreale, Asteraceae.",
    "55275",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-84935",
    "chrysanthemum-indicum-callus-culture-extract",
    "Chrysanthemum Indicum Callus Culture Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Chrysanthemum Indicum Callus Culture Extract is the extract of a culture of the callus cells of Chrysanthemum indicum L., Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84935 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Chrysanthemum Indicum Callus Culture Extract is the extract of a culture of the callus cells of Chrysanthemum indicum L., Asteraceae.",
    "84935",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-84934",
    "chrysanthemum-indicum-flower-leaf-stem-extract",
    "Chrysanthemum Indicum Flower/Leaf/Stem Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Chrysanthemum Indicum Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of Chrysanthemum indicum L., Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84934 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Chrysanthemum Indicum Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of Chrysanthemum indicum L., Asteraceae.",
    "84934",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-84836",
    "chrysanthemum-parthenium-flower-leaf-stem-juice",
    "Chrysanthemum Parthenium Flower/Leaf/Stem Juice",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Chrysanthemum Parthenium Flower/Leaf/Stem Juice is the juice expressed from the leaves, flowers, and stems of the Feverfew, Chrysanthemum pa).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84836 • CAS 89997-65-9 • EC 289-701-2. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Chrysanthemum Parthenium Flower/Leaf/Stem Juice is the juice expressed from the leaves, flowers, and stems of the Feverfew, Chrysanthemum parthenium, .",
    "84836",
    "",
    [
      "CAS 89997-65-9"
    ]
  ],
  [
    "ing-cosing-86241",
    "chrysophyllum-cainito-fruit-extract",
    "Chrysophyllum Cainito Fruit Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Chrysophyllum Cainito Fruit Extract is the extract of the fruit of Chrysophyllum cainito L., Sapotaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86241 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Chrysophyllum Cainito Fruit Extract is the extract of the fruit of Chrysophyllum cainito L., Sapotaceae.",
    "86241",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-32711",
    "ci-14700",
    "CI 14700",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Colorant",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Colorant. (Disodium 3-[(2,4-dimethyl-5-sulphonatophenyl)azo]-4-hydroxynaphthalene-1-sulphonate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục IV/18 ( CI 14700) II/1341 (Ponceau SX; CI 14700: when used as a substance in hair dye products) (EC 1223/2009).",
    "EU CosIng Ref #32711 • CAS 4548-53-2 • EC 224-909-9 • Annex IV/18 ( CI 14700) II/1341 (Ponceau SX; CI 14700: when used as a substance in hair dye products). Chức năng công bố: Colorant. Mô tả kỹ thuật: Disodium 3-[(2,4-dimethyl-5-sulphonatophenyl)azo]-4-hydroxynaphthalene-1-sulphonate.",
    "32711",
    "IV/18 ( CI 14700) II/1341 (Ponceau SX; CI 14700: when used as a substance in hair dye products)",
    [
      "CAS 4548-53-2"
    ]
  ],
  [
    "ing-cosing-32724",
    "ci-15985",
    "CI 15985",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Colorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Colorant. (Disodium 6-hydroxy-5-[(4-sulphonatophenyl)azo]naphthalene-2-sulphonate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/31 của EU CosIng.",
    "EU CosIng Ref #32724 • CAS 2783-94-0 • EC 220-491-7 • Annex IV/31. Chức năng công bố: Colorant. Mô tả kỹ thuật: Disodium 6-hydroxy-5-[(4-sulphonatophenyl)azo]naphthalene-2-sulphonate.",
    "32724",
    "IV/31",
    [
      "CAS 2783-94-0"
    ]
  ],
  [
    "ing-cosing-32730",
    "ci-17200",
    "CI 17200",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Colorant, Hair Dyeing",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Colorant, Hair Dyeing. (Disodium 5-amino-4-hydroxy-3-(phenylazo)naphthalene-2,7-disulphonate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục IV/37 (CI 17200) III/254 (Acid Red 33) (EC 1223/2009).",
    "EU CosIng Ref #32730 • CAS 3567-66-6 • EC 222-656-9 • Annex IV/37 (CI 17200) III/254 (Acid Red 33). Chức năng công bố: Colorant, Hair Dyeing. Mô tả kỹ thuật: Disodium 5-amino-4-hydroxy-3-(phenylazo)naphthalene-2,7-disulphonate.",
    "32730",
    "IV/37 (CI 17200) III/254 (Acid Red 33)",
    [
      "CAS 3567-66-6"
    ]
  ],
  [
    "ing-cosing-32737",
    "ci-19140",
    "CI 19140",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Colorant, Hair Dyeing",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Colorant, Hair Dyeing. (Trisodium 5-hydroxy-1-(4-sulphophenyl)-4-(4-sulphophenylazo)pyrazole-3-carboxylate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục IV/44 (CI 19140) III/189 (Acid Yellow 23; Acid Yellow 23 Aluminum lake) (EC 1223/2009).",
    "EU CosIng Ref #32737 • CAS 1934-21-0 • EC 217-699-5 • Annex IV/44 (CI 19140) III/189 (Acid Yellow 23; Acid Yellow 23 Aluminum lake). Chức năng công bố: Colorant, Hair Dyeing. Mô tả kỹ thuật: Trisodium 5-hydroxy-1-(4-sulphophenyl)-4-(4-sulphophenylazo)pyrazole-3-carboxylate.",
    "32737",
    "IV/44 (CI 19140) III/189 (Acid Yellow 23; Acid Yellow 23 Aluminum lake)",
    [
      "CAS 1934-21-0"
    ]
  ],
  [
    "ing-cosing-32748",
    "ci-40800",
    "CI 40800",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Colorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Colorant. (beta Carotene).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/55 của EU CosIng.",
    "EU CosIng Ref #32748 • CAS 116-32-5 / 7235-40-7 / 31797-85-0 • EC - 230-636-6 / - • Annex IV/55. Chức năng công bố: Colorant. Mô tả kỹ thuật: beta Carotene.",
    "32748",
    "IV/55",
    [
      "betacarotene",
      "CAS 116-32-5 / 7235-40-7 / 31797-85-0"
    ]
  ],
  [
    "ing-cosing-32756",
    "ci-42090",
    "CI 42090",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Colorant, Hair Dyeing",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Colorant, Hair Dyeing. (Dihydrogen (ethyl)[4-[4-[ethyl(3-sulphonatobenzyl)]amino]-2'-sulphonatobenzhydrylidene]cyclohexa-2,5-dien-1-ylidene](3-sulphonatobenzyl)ammo).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục IV/63 (CI 42090) III/190 (Acid Blue 9; Acid Blue 9 Ammonium Salt; Acid Blue 9 Aluminum Lake) (EC 1223/2009).",
    "EU CosIng Ref #32756 • CAS 2650-18-2/ 37307-56-5/ 3844-45-9 • EC -/ -/ 223-339-8 • Annex IV/63 (CI 42090) III/190 (Acid Blue 9; Acid Blue 9 Ammonium Salt; Acid Blue 9 Aluminum Lake). Chức năng công bố: Colorant, Hair Dyeing. Mô tả kỹ thuật: Dihydrogen (ethyl)[4-[4-[ethyl(3-sulphonatobenzyl)]amino]-2'-sulphonatobenzhydrylidene]cyclohexa-2,5-dien-1-ylidene](3-sulphonatobenzyl)ammonium, diso.",
    "32756",
    "IV/63 (CI 42090) III/190 (Acid Blue 9; Acid Blue 9 Ammonium Salt; Acid Blue 9 Aluminum Lake)",
    [
      "CAS 2650-18-2/ 37307-56-5/ 3844-45-9"
    ]
  ],
  [
    "ing-cosing-32776",
    "ci-47005",
    "CI 47005",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Colorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Colorant. (1H-Indene-1,3(2H)-dione, 2-(2-quinolinyl)-, sulfonated, sodium salts; D & C Yellow no. 10).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/82 của EU CosIng.",
    "EU CosIng Ref #32776 • CAS 8004-92-0 / 94891-32-4 / 95193-83-2 / 68814-04-0 • EC - / 305-632-3 / 305-897-5 • Annex IV/82. Chức năng công bố: Colorant. Mô tả kỹ thuật: 1H-Indene-1,3(2H)-dione, 2-(2-quinolinyl)-, sulfonated, sodium salts; D & C Yellow no. 10.",
    "32776",
    "IV/82",
    []
  ],
  [
    "ing-cosing-32783",
    "ci-60725",
    "CI 60725",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Colorant",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Colorant. (1-Hydroxy-4-(p-toluidino)anthraquinone).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục IV/89 (CI 60725) II/1363 (Solvent Violet 13; CI 60725: when used as a substance in hair dye products) (EC 1223/2009).",
    "EU CosIng Ref #32783 • CAS 81-48-1 • EC 201-353-5 • Annex IV/89 (CI 60725) II/1363 (Solvent Violet 13; CI 60725: when used as a substance in hair dye products). Chức năng công bố: Colorant. Mô tả kỹ thuật: 1-Hydroxy-4-(p-toluidino)anthraquinone.",
    "32783",
    "IV/89 (CI 60725) II/1363 (Solvent Violet 13; CI 60725: when used as a substance in hair dye products)",
    [
      "CAS 81-48-1"
    ]
  ],
  [
    "ing-cosing-32785",
    "ci-61565",
    "CI 61565",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Colorant",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Colorant. (1,4-bis(p-Tolylamino)anthraquinone).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục IV/91 (CI 61565) II/1364 (Solvent Green 3; CI 61565: when used as a substance in hair dye products) (EC 1223/2009).",
    "EU CosIng Ref #32785 • CAS 128-80-3 • EC 204-909-5 • Annex IV/91 (CI 61565) II/1364 (Solvent Green 3; CI 61565: when used as a substance in hair dye products). Chức năng công bố: Colorant. Mô tả kỹ thuật: 1,4-bis(p-Tolylamino)anthraquinone.",
    "32785",
    "IV/91 (CI 61565) II/1364 (Solvent Green 3; CI 61565: when used as a substance in hair dye products)",
    [
      "CAS 128-80-3"
    ]
  ],
  [
    "ing-cosing-32794",
    "ci-73360",
    "CI 73360",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Colorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Colorant. (6-Chloro-2-(6-chloro-4-methyl-3-oxobenzo[b]thien-2(3H)-ylidene)-4-methylbenzo[b]thiophene-3(2H)-one).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/100 của EU CosIng.",
    "EU CosIng Ref #32794 • CAS 2379-74-0 • EC 219-163-6 • Annex IV/100. Chức năng công bố: Colorant. Mô tả kỹ thuật: 6-Chloro-2-(6-chloro-4-methyl-3-oxobenzo[b]thien-2(3H)-ylidene)-4-methylbenzo[b]thiophene-3(2H)-one.",
    "32794",
    "IV/100",
    [
      "CAS 2379-74-0"
    ]
  ],
  [
    "ing-cosing-32842",
    "ciclopirox-olamine",
    "Ciclopirox Olamine",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Anti-Seborrheic, Antimicrobial",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Antimicrobial. (6-Cyclohexyl-1-hydroxy-4-methylpyridin-2(1H)-one, compound with 2-aminoethanol (1:1)).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #32842 • CAS 41621-49-2 • EC 255-464-9 • Annex III/61. Chức năng công bố: Anti-Seborrheic, Antimicrobial. Mô tả kỹ thuật: 6-Cyclohexyl-1-hydroxy-4-methylpyridin-2(1H)-one, compound with 2-aminoethanol (1:1).",
    "32842",
    "III/61",
    [
      "CAS 41621-49-2"
    ]
  ],
  [
    "ing-cosing-55449",
    "cimicifuga-racemosa-root-extract",
    "Cimicifuga Racemosa Root Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antimicrobial, Antioxidant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Cimicifuga Racemosa Root Extract is an extract of the roots of the Black Cohosh, Cimicifuga racemosa, Ranunculaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55449 • CAS 84776-26-1 • EC 283-951-6. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Cimicifuga Racemosa Root Extract is an extract of the roots of the Black Cohosh, Cimicifuga racemosa, Ranunculaceae.",
    "55449",
    "",
    [
      "CAS 84776-26-1"
    ]
  ],
  [
    "ing-cosing-32846",
    "cinnamal",
    "Cinnamal",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Denaturant, Flavouring",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Denaturant, Flavouring. (Cinnamaldehyde; 2-Propenal, 3-phenyl-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/76 (EC 1223/2009).",
    "EU CosIng Ref #32846 • CAS 104-55-2 • EC 203-213-9 • Annex III/76. Chức năng công bố: Denaturant, Flavouring. Mô tả kỹ thuật: Cinnamaldehyde; 2-Propenal, 3-phenyl-.",
    "32846",
    "III/76",
    [
      "CAS 104-55-2"
    ]
  ],
  [
    "ing-cosing-39323",
    "cinnamomum-camphora-linalooliferum-leaf-extract",
    "Cinnamomum Camphora Linalooliferum Leaf Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Cinnamomum Camphora Linalooliferum Leaf Extract is an extract obtained from the leaves of the Camphor Tree, Cinnamomum camphora (L.) var. li).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/84 (EC 1223/2009).",
    "EU CosIng Ref #39323 • CAS 91745-89-0 • EC 294-760-2 • Annex III/84. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Cinnamomum Camphora Linalooliferum Leaf Extract is an extract obtained from the leaves of the Camphor Tree, Cinnamomum camphora (L.) var. linaloolifer.",
    "39323",
    "III/84",
    [
      "CAS 91745-89-0"
    ]
  ],
  [
    "ing-cosing-39324",
    "cinnamomum-camphora-linalooliferum-leaf-oil",
    "Cinnamomum Camphora Linalooliferum Leaf Oil",
    "Tinh dầu thơm thực vật (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "essential_oil",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Cinnamomum Camphora Linalooliferum Leaf Oil is an essential oil obtained from the leaves of the Camphor Tree, Cinnamomum camphora (L.) var).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/84 (EC 1223/2009).",
    "EU CosIng Ref #39324 • CAS 91745-89-0 • EC 294-760-2 • Annex III/84. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Cinnamomum Camphora Linalooliferum Leaf Oil is an essential oil obtained from the leaves of the Camphor Tree, Cinnamomum camphora (L.) var. linaloolif.",
    "39324",
    "III/84",
    [
      "CAS 91745-89-0"
    ]
  ],
  [
    "ing-cosing-75369",
    "cinnamomum-zeylanicum-bark-extract",
    "Cinnamomum Zeylanicum Bark Extract",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antimicrobial, Antioxidant",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Cinnamomum Zeylanicum Bark Extract is an extract obtained from the dried bark of the Ceylon Cinnamon, Cinnamomum zeylanicum, Lauraceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75369 • CAS 84649-98-9 • EC 283-479-0. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Cinnamomum Zeylanicum Bark Extract is an extract obtained from the dried bark of the Ceylon Cinnamon, Cinnamomum zeylanicum, Lauraceae.",
    "75369",
    "",
    [
      "CAS 84649-98-9"
    ]
  ],
  [
    "ing-cosing-93296",
    "cinnamoyl-tryptamine",
    "Cinnamoyl Tryptamine",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (2-Propenamide, N-[2-(1H-indol-3-yl)ethyl]-3-phenyl-, (2E)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93296 • CAS 212707-61-4. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 2-Propenamide, N-[2-(1H-indol-3-yl)ethyl]-3-phenyl-, (2E)-.",
    "93296",
    "",
    [
      "CAS 212707-61-4"
    ]
  ],
  [
    "ing-cosing-89228",
    "cinnamoylhydroxamic-acid",
    "Cinnamoylhydroxamic Acid",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Antioxidant, Chelating",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Chelating. (Cinnamoylhydroxamic Acid is the organic compound).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89228 • CAS 3669-32-7. Chức năng công bố: Antioxidant, Chelating. Mô tả kỹ thuật: Cinnamoylhydroxamic Acid is the organic compound.",
    "89228",
    "",
    [
      "CAS 3669-32-7"
    ]
  ],
  [
    "ing-cosing-32853",
    "cinnamyl-alcohol",
    "Cinnamyl Alcohol",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Flavouring, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Flavouring, Perfuming. (Cinnamyl alcohol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/69 (EC 1223/2009).",
    "EU CosIng Ref #32853 • CAS 104-54-1 • EC 203-212-3 • Annex III/69. Chức năng công bố: Flavouring, Perfuming. Mô tả kỹ thuật: Cinnamyl alcohol.",
    "32853",
    "III/69",
    [
      "CAS 104-54-1"
    ]
  ],
  [
    "ing-cosing-32854",
    "cinoxate",
    "Cinoxate",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (2-Propenoic acid, 3-(4-methoxyphenyl)-, 2-ethoxyethyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32854 • CAS 104-28-9 • EC 203-191-0. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: 2-Propenoic acid, 3-(4-methoxyphenyl)-, 2-ethoxyethyl ester.",
    "32854",
    "",
    [
      "CAS 104-28-9"
    ]
  ],
  [
    "ing-cosing-41385",
    "cis-rose-ketone-2",
    "Cis-rose Ketone-2",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. ((Z)-1-(2,6,6-Trimethyl-1-cyclohexenyl)-2-buten-1-one; cis-beta-damascone).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/162 (EC 1223/2009).",
    "EU CosIng Ref #41385 • CAS 23726-92-3 • EC 245-843-7 • Annex III/162. Chức năng công bố: Perfuming. Mô tả kỹ thuật: (Z)-1-(2,6,6-Trimethyl-1-cyclohexenyl)-2-buten-1-one; cis-beta-damascone.",
    "41385",
    "III/162",
    [
      "CAS 23726-92-3"
    ]
  ],
  [
    "ing-cosing-86331",
    "cistanche-tubulosa-root-extract",
    "Cistanche Tubulosa Root Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Cistanche Tubulosa Root Extract is the extract of the roots of Cistanche Tubulosa, Orobanchaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86331 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Cistanche Tubulosa Root Extract is the extract of the roots of Cistanche Tubulosa, Orobanchaceae.",
    "86331",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55467",
    "cistus-ladaniferus-leaf-stem-water",
    "Cistus Ladaniferus Leaf/Stem Water",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Cistus Ladaniferus Leaf/Stem Water is an aqueous solution of the steam distillate obtained from the leaves and stems of Cistus ladaniferus).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55467 • CAS 89997-74-0 • EC 289-711-7. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Cistus Ladaniferus Leaf/Stem Water is an aqueous solution of the steam distillate obtained from the leaves and stems of Cistus ladaniferus.",
    "55467",
    "",
    [
      "CAS 89997-74-0"
    ]
  ],
  [
    "ing-cosing-55471",
    "citronellyl-methylcrotonate",
    "Citronellyl Methylcrotonate",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (2-Butenoic acid, 3-methyl-, 3,7-dimethyl-6-octenyl ester; 3,7-Dimethyl-6-octenyl trans-3-Methyl-2-butenoate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #55471 • CAS 20770-40-5 • EC 244-019-4. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: 2-Butenoic acid, 3-methyl-, 3,7-dimethyl-6-octenyl ester; 3,7-Dimethyl-6-octenyl trans-3-Methyl-2-butenoate.",
    "55471",
    "",
    [
      "CAS 20770-40-5"
    ]
  ],
  [
    "ing-cosing-87443",
    "citrullus-lanatus-fruit-extract",
    "Citrullus Lanatus Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Citrullus Lanatus Fruit Extract is an extract of the fruit of the Watermelon, Citrullus lanatus, Cucurbitaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87443 • CAS 90244-99-8 • EC 290-802-9. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Citrullus Lanatus Fruit Extract is an extract of the fruit of the Watermelon, Citrullus lanatus, Cucurbitaceae.",
    "87443",
    "",
    [
      "CAS 90244-99-8"
    ]
  ],
  [
    "ing-cosing-84859",
    "citrullus-lanatus-fruit-juice",
    "Citrullus Lanatus Fruit Juice",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Flavouring, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Flavouring, Humectant. (Citrullus Lanatus Fruit Juice is the juice expressed from the fruit of the Watermelon, Citrullus lanatus, Cucurbitaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84859 • CAS 90244-99-8 • EC 290-802-9. Chức năng công bố: Flavouring, Humectant. Mô tả kỹ thuật: Citrullus Lanatus Fruit Juice is the juice expressed from the fruit of the Watermelon, Citrullus lanatus, Cucurbitaceae.",
    "84859",
    "",
    [
      "CAS 90244-99-8"
    ]
  ],
  [
    "ing-cosing-96630",
    "citrus-aurantium-amara-peel-water",
    "Citrus Aurantium Amara Peel Water",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Citrus Aurantium Amara Peel Water is the aqueous solution of the steam distillate obtained from the peel of Citrus aurantium amara, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96630 • CAS 72968-50-4 • EC 277-143-2 (I). Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Citrus Aurantium Amara Peel Water is the aqueous solution of the steam distillate obtained from the peel of Citrus aurantium amara, Rutaceae (The acce.",
    "96630",
    "",
    [
      "CAS 72968-50-4"
    ]
  ],
  [
    "ing-cosing-55360",
    "citrus-aurantium-dulcis-fruit-extract",
    "Citrus Aurantium Dulcis Fruit Extract",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Skin Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (Citrus Aurantium Dulcis Fruit Extract is an extract of the fruit of the Sweet Orange, Citrus aurantium L. var. dulcis L., Rutaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #55360 • CAS 8028-48-6 / 84012-28-2 • EC 232-433-8 / -. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: Citrus Aurantium Dulcis Fruit Extract is an extract of the fruit of the Sweet Orange, Citrus aurantium L. var. dulcis L., Rutaceae.",
    "55360",
    "",
    [
      "CAS 8028-48-6 / 84012-28-2"
    ]
  ],
  [
    "ing-cosing-100219",
    "citrus-aurantium-peel-oil",
    "Citrus Aurantium Peel Oil",
    "Tinh dầu thơm thực vật (CosIng)",
    "Fragrance",
    "essential_oil",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (The monograph for this INCI name is under development).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #100219. Chức năng công bố: Fragrance. Mô tả kỹ thuật: The monograph for this INCI name is under development..",
    "100219",
    "",
    []
  ],
  [
    "ing-cosing-93695",
    "citrus-australasica-fruit-extract",
    "Citrus Australasica Fruit Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Citrus Australasica Fruit Extract is the extract of the fruit of Citrus australasica, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93695 • CAS 1174331-57-7. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Citrus Australasica Fruit Extract is the extract of the fruit of Citrus australasica, Rutaceae..",
    "93695",
    "",
    [
      "CAS 1174331-57-7"
    ]
  ],
  [
    "ing-cosing-99540",
    "citrus-australasica-fruit-powder",
    "Citrus Australasica Fruit Powder",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Citrus Australasica Fruit Powder is the powder obtained from the dried, ground fruit of Citrus australasica).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #99540 • CAS 1174331-57-7 (generic). Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Citrus Australasica Fruit Powder is the powder obtained from the dried, ground fruit of Citrus australasica..",
    "99540",
    "",
    [
      "CAS 1174331-57-7 (generic)"
    ]
  ],
  [
    "ing-cosing-93703",
    "citrus-australasica-seed-oil",
    "Citrus Australasica Seed Oil",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Citrus Australasica Seed Oil is the fixed oil expressed from the seeds of Citrus australasica, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93703 • CAS 1174331-57-7. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Citrus Australasica Seed Oil is the fixed oil expressed from the seeds of Citrus australasica, Rutaceae..",
    "93703",
    "",
    [
      "CAS 1174331-57-7"
    ]
  ],
  [
    "ing-cosing-86841",
    "citrus-clementina-leaf-cell-extract",
    "Citrus Clementina Leaf Cell Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Citrus Clementina Leaf Cell Extract is the extract of a culture of the leaf cells of Citrus clementina, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86841 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Citrus Clementina Leaf Cell Extract is the extract of a culture of the leaf cells of Citrus clementina, Rutaceae.",
    "86841",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-87282",
    "citrus-depressa-fruit-water",
    "Citrus Depressa Fruit Water",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Citrus Depressa Fruit Water is an aqueous solution of the steam distillate obtained from the fruit of Citrus depressa, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87282 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Citrus Depressa Fruit Water is an aqueous solution of the steam distillate obtained from the fruit of Citrus depressa, Rutaceae.",
    "87282",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83391",
    "citrus-depressa-peel-extract",
    "Citrus Depressa Peel Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Citrus Depressa Peel Extract is the extract of the peel of Citrus depressa, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83391 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Citrus Depressa Peel Extract is the extract of the peel of Citrus depressa, Rutaceae.",
    "83391",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-95788",
    "citrus-glauca-fruit-powder",
    "Citrus Glauca Fruit Powder",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Hair Conditioning, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Humectant. (Citrus Glauca Fruit Powder is the powder obtained from the dried, ground fruit of Citrus glauca, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #95788 • CAS 1174331-62-4. Chức năng công bố: Hair Conditioning, Humectant. Mô tả kỹ thuật: Citrus Glauca Fruit Powder is the powder obtained from the dried, ground fruit of Citrus glauca, Rutaceae..",
    "95788",
    "",
    [
      "CAS 1174331-62-4"
    ]
  ],
  [
    "ing-cosing-85231",
    "citrus-hassaku-fruit-extract",
    "Citrus Hassaku Fruit Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Citrus Hassaku Fruit Extract is the extract of the fruit of Citrus hassaku).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85231 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Citrus Hassaku Fruit Extract is the extract of the fruit of Citrus hassaku.",
    "85231",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-87283",
    "citrus-hassaku-natsudaidai-fruit-juice",
    "Citrus Hassaku/Natsudaidai Fruit Juice",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Citrus Hassaku/Natsudaidai Fruit Juice is the juice expressed from the fruit of a hybrid of Citrus hassaku and Citrus natsudaidai).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87283 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Citrus Hassaku/Natsudaidai Fruit Juice is the juice expressed from the fruit of a hybrid of Citrus hassaku and Citrus natsudaidai.",
    "87283",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86028",
    "citrus-iyo-fruit-extract",
    "Citrus Iyo Fruit Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning - Emollient",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning - Emollient. (Citrus Iyo Fruit Extract is the extract of the fruit of Citrus iyo, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86028 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning - Emollient. Mô tả kỹ thuật: Citrus Iyo Fruit Extract is the extract of the fruit of Citrus iyo, Rutaceae.",
    "86028",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86029",
    "citrus-iyo-peel-extract",
    "Citrus Iyo Peel Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Citrus Iyo Peel Extract is the extract of the peel of Citrus iyo, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86029 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Citrus Iyo Peel Extract is the extract of the peel of Citrus iyo, Rutaceae.",
    "86029",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88357",
    "citrus-iyo-peel-water",
    "Citrus Iyo Peel Water",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Citrus Iyo Peel Water is an aqueous solution of the steam distillate obtained from the peel of Citrus iyo, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88357 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Citrus Iyo Peel Water is an aqueous solution of the steam distillate obtained from the peel of Citrus iyo, Rutaceae..",
    "88357",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86205",
    "citrus-junos-extract",
    "Citrus Junos Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Citrus Junos Extract is the extract of the whole plant, Citrus junos, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86205 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Citrus Junos Extract is the extract of the whole plant, Citrus junos, Rutaceae.",
    "86205",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55384",
    "citrus-junos-fruit-extract",
    "Citrus Junos Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Citrus Junos Fruit Extract is an extract of the fruits of Citrus junos, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55384 • CAS - • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Citrus Junos Fruit Extract is an extract of the fruits of Citrus junos, Rutaceae.",
    "55384",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83069",
    "citrus-junos-fruit-juice",
    "Citrus Junos Fruit Juice",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Citrus Junos Fruit Juice is the juice expressed from the fruits of Citrus junos, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83069 • CAS 233683-84-6 • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Citrus Junos Fruit Juice is the juice expressed from the fruits of Citrus junos, Rutaceae.",
    "83069",
    "",
    [
      "CAS 233683-84-6"
    ]
  ],
  [
    "ing-cosing-85114",
    "citrus-limon-fruit-extract",
    "Citrus Limon Fruit Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Skin Conditioning - Miscellaneous",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning - Miscellaneous. (Citrus Limon Fruit Extract is an extract of the fruit of the Lemon, Citrus limon (L.), Rutaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/358 (EC 1223/2009).",
    "EU CosIng Ref #85114 • CAS 92346-89-9 / 84929-31-7 / 85085-28-5 • EC 296-174-2 / 284-515-8 / 285-359-3 • Annex II/358. Chức năng công bố: Fragrance, Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Citrus Limon Fruit Extract is an extract of the fruit of the Lemon, Citrus limon (L.), Rutaceae.",
    "85114",
    "II/358",
    []
  ],
  [
    "ing-cosing-55426",
    "citrus-medica-vulgaris-fruit-extract",
    "Citrus Medica Vulgaris Fruit Extract",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Antioxidant, Chelating",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Chelating. (Citrus Medica Vulgaris Fruit Extract is an extract of the fruit of the Cedrat, Citrus medica L. var. vulgaris, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55426 • CAS 92346-90-2 • EC 296-175-8. Chức năng công bố: Antioxidant, Chelating. Mô tả kỹ thuật: Citrus Medica Vulgaris Fruit Extract is an extract of the fruit of the Cedrat, Citrus medica L. var. vulgaris, Rutaceae.",
    "55426",
    "",
    [
      "CAS 92346-90-2"
    ]
  ],
  [
    "ing-cosing-86328",
    "citrus-natsudaidai-peel-extract",
    "Citrus Natsudaidai Peel Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Citrus Natsudaidai Peel Extract is the extract of the peel of Citrus natsudaidai, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86328 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Citrus Natsudaidai Peel Extract is the extract of the peel of Citrus natsudaidai, Rutaceae.",
    "86328",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-98395",
    "citrus-paradisi-juice-extract",
    "Citrus Paradisi Juice Extract",
    "Chất làm mềm & khóa ẩm (CosIng) [Cấm EU Annex II]",
    "Antioxidant, Skin Conditioning",
    "emollient",
    "high",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Citrus Paradisi Juice Extract is the extract of Citrus Paradisi Juice. (The accepted scientific name for Citrus paradisi is Citrus maxima)).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/358 (EC 1223/2009).",
    "EU CosIng Ref #98395 • CAS 84696-38-8 • EC 283-646-8 • Annex II/358. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Citrus Paradisi Juice Extract is the extract of Citrus Paradisi Juice. (The accepted scientific name for Citrus paradisi is Citrus maxima)..",
    "98395",
    "II/358",
    [
      "CAS 84696-38-8"
    ]
  ],
  [
    "ing-cosing-91245",
    "citrus-sinensis-fruit-extract",
    "Citrus Sinensis Fruit Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Citrus Sinensis (Orange) Fruit Extract is the extract of the fruit of Citrus sinensis, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #91245 • CAS 8028-48-6 • EC 232-433-8. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Citrus Sinensis (Orange) Fruit Extract is the extract of the fruit of Citrus sinensis, Rutaceae..",
    "91245",
    "",
    [
      "CAS 8028-48-6"
    ]
  ],
  [
    "ing-cosing-41418",
    "citrus-sinensis-peel-oil-expressed",
    "Citrus Sinensis Peel Oil Expressed",
    "Tinh dầu thơm thực vật (CosIng)",
    "Perfuming",
    "essential_oil",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Orange oil; Sweet orange oil. Citrus Sinensis peel Oil Expressed is an essential oil expressed from fresh the epicarps of the Sweet Orange V).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #41418 • CAS 97766-30-8 / 8028-48-6 • EC 307-891-8 / 232-433-8. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Orange oil; Sweet orange oil. Citrus Sinensis peel Oil Expressed is an essential oil expressed from fresh the epicarps of the Sweet Orange Valencia, C.",
    "41418",
    "",
    [
      "CAS 97766-30-8 / 8028-48-6"
    ]
  ],
  [
    "ing-cosing-83102",
    "citrus-sudachi-fruit-juice",
    "Citrus Sudachi Fruit Juice",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Citrus Sudachi Fruit Juice is the juice expressed from the fruit of Citrus sudachi, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83102 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Citrus Sudachi Fruit Juice is the juice expressed from the fruit of Citrus sudachi, Rutaceae.",
    "83102",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88362",
    "citrus-sunki-peel-extract",
    "Citrus Sunki Peel Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Citrus Sunki Peel Extract is the extract of the peel of Citrus sunki, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88362 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Citrus Sunki Peel Extract is the extract of the peel of Citrus sunki, Rutaceae..",
    "88362",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-87286",
    "citrus-tangelo-fruit-juice",
    "Citrus Tangelo Fruit Juice",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Citrus Tangelo Fruit Juice is the juice expressed from the fruit of Citrus x tangelo, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87286 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Citrus Tangelo Fruit Juice is the juice expressed from the fruit of Citrus x tangelo, Rutaceae.",
    "87286",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85831",
    "citrus-unshiu-fruit-extract",
    "Citrus Unshiu Fruit Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Citrus Unshiu Fruit Extract is the extract of the fruit of the Mandarin orange, Satsuma, Citrus unshiu, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85831 • CAS 98106-71-9 • EC 308-594-6. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Citrus Unshiu Fruit Extract is the extract of the fruit of the Mandarin orange, Satsuma, Citrus unshiu, Rutaceae.",
    "85831",
    "",
    [
      "CAS 98106-71-9"
    ]
  ],
  [
    "ing-cosing-85830",
    "citrus-unshiu-fruit-juice",
    "Citrus Unshiu Fruit Juice",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Citrus Unshiu Fruit Juice is the juice expressed from the fruit of the Mandarin orange, Satsuma, Citrus unshiu, Rutaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85830 • CAS 98106-71-9 • EC 308-594-6. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Citrus Unshiu Fruit Juice is the juice expressed from the fruit of the Mandarin orange, Satsuma, Citrus unshiu, Rutaceae.",
    "85830",
    "",
    [
      "CAS 98106-71-9"
    ]
  ],
  [
    "ing-cosing-82419",
    "citrus-unshiu-fruit-powder",
    "Citrus Unshiu Fruit Powder",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antioxidant, Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Fragrance. (Citrus Unshiu Fruit Powder is the powder of the fruits of the Mandarin orange, Satsuma, Citrus unshiu, Rutaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #82419 • CAS 98106-71-9 • EC 308-594-6. Chức năng công bố: Antioxidant, Fragrance. Mô tả kỹ thuật: Citrus Unshiu Fruit Powder is the powder of the fruits of the Mandarin orange, Satsuma, Citrus unshiu, Rutaceae.",
    "82419",
    "",
    [
      "CAS 98106-71-9"
    ]
  ],
  [
    "ing-cosing-82259",
    "cladosiphon-novae-caledoniae-extract",
    "Cladosiphon Novae-caledoniae Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Cladosiphon Novae-Caledoniae Extract is an extract obtained from the Alga, Cladosiphon Novae-Caledoniae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82259 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Cladosiphon Novae-Caledoniae Extract is an extract obtained from the Alga, Cladosiphon Novae-Caledoniae.",
    "82259",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-87176",
    "cladosiphon-novae-caledoniae-polysaccharide",
    "Cladosiphon Novae-caledoniae Polysaccharide",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Protecting",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Protecting. (Cladosiphon Novae-Caledoniae Polysaccharide is the polysaccharide fraction isolated from the alga, Cladosiphon novae-caledoniae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87176 • CAS - • EC -. Chức năng công bố: Humectant, Skin Protecting. Mô tả kỹ thuật: Cladosiphon Novae-Caledoniae Polysaccharide is the polysaccharide fraction isolated from the alga, Cladosiphon novae-caledoniae.",
    "87176",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82849",
    "clay-minerals",
    "Clay Minerals",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Astringent, Binding",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Astringent, Binding. (Clay Minerals are various minerals isolated from clay).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82849 • CAS - • EC -. Chức năng công bố: Astringent, Binding. Mô tả kỹ thuật: Clay Minerals are various minerals isolated from clay.",
    "82849",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-32909",
    "climbazole",
    "Climbazole",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Anti-Seborrheic, Antimicrobial",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Antimicrobial. (2-Butanone, 1-(4-chlorophenoxy)-1-(1H-imidazol-1-yl)-3,3-dimethyl-).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/32 của EU CosIng.",
    "EU CosIng Ref #32909 • CAS 38083-17-9 • EC 253-775-4 • Annex V/32. Chức năng công bố: Anti-Seborrheic, Antimicrobial. Mô tả kỹ thuật: 2-Butanone, 1-(4-chlorophenoxy)-1-(1H-imidazol-1-yl)-3,3-dimethyl-.",
    "32909",
    "V/32",
    [
      "CAS 38083-17-9"
    ]
  ],
  [
    "ing-cosing-86027",
    "clitocybe-aurantiaca-mycelium-extract",
    "Clitocybe Aurantiaca Mycelium Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Clitocybe Aurantiaca Mycelium Extract is the extract of the mycelium of the mushroom).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86027 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Clitocybe Aurantiaca Mycelium Extract is the extract of the mycelium of the mushroom.",
    "86027",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-87161",
    "cobamamide",
    "Cobamamide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Inner salt of the Co-(5'-deoxyadenosine-5') derivative of the 3'-ester of cobinamide phosphate with 5,6-dimethyl-1-alpha-D-ribofuranosylbenz).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87161 • CAS 13870-90-1 • EC 237-627-6. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Inner salt of the Co-(5'-deoxyadenosine-5') derivative of the 3'-ester of cobinamide phosphate with 5,6-dimethyl-1-alpha-D-ribofuranosylbenzimidazole.",
    "87161",
    "",
    [
      "CAS 13870-90-1"
    ]
  ],
  [
    "ing-cosing-32918",
    "cocamide-dea",
    "Cocamide DEA",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Emulsion Stabilising, Surfactant - Cleansing",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Surfactant - Cleansing. (Amides, coco, N,N-bis(hydroxyethyl)).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #32918 • CAS 68603-42-9 • EC 271-657-0/931-329-6 • Annex III/60. Chức năng công bố: Emulsion Stabilising, Surfactant - Cleansing. Mô tả kỹ thuật: Amides, coco, N,N-bis(hydroxyethyl).",
    "32918",
    "III/60",
    [
      "CAS 68603-42-9"
    ]
  ],
  [
    "ing-cosing-82664",
    "cocamide-dipa",
    "Cocamide Dipa",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying.",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #82664 • CAS - • EC - • Annex III/60. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying.",
    "82664",
    "III/60",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-32919",
    "cocamide-mea",
    "Cocamide MEA",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Foam Boosting, Viscosity Controlling",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Foam Boosting, Viscosity Controlling. (Cocamide MEA is a mixture of ethanolamides of Coconut Acid. It conforms generally to the formula:).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32919 • CAS 68140-00-1 • EC 268-770-2. Chức năng công bố: Surfactant - Foam Boosting, Viscosity Controlling. Mô tả kỹ thuật: Cocamide MEA is a mixture of ethanolamides of Coconut Acid. It conforms generally to the formula:.",
    "32919",
    "",
    [
      "CAS 68140-00-1"
    ]
  ],
  [
    "ing-cosing-75240",
    "cocamidopropyl-hydroxysultaine",
    "Cocamidopropyl Hydroxysultaine",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Antistatic, Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antistatic, Cleansing. (1-Propanaminium, N-(3-aminopropyl)-2-hydroxy-N,N-dimethyl-3-sulfo-, N-coco acyl derivs., hydroxides, inner salts).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75240 • CAS 68139-30-0 • EC 268-761-3. Chức năng công bố: Antistatic, Cleansing. Mô tả kỹ thuật: 1-Propanaminium, N-(3-aminopropyl)-2-hydroxy-N,N-dimethyl-3-sulfo-, N-coco acyl derivs., hydroxides, inner salts.",
    "75240",
    "",
    [
      "CAS 68139-30-0"
    ]
  ],
  [
    "ing-cosing-32936",
    "cocamidopropyl-pg-dimonium-chloride-phosphate",
    "Cocamidopropyl Pg-dimonium Chloride Phosphate",
    "Thành phần điều hòa da (CosIng)",
    "Antistatic, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (Phosphoric acid, triester with N-(2,3-dihydroxypropyl)-N,N-dimethyl-3-[(1-oxococo-alkyl)amino-1-propanaminium chloride).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #32936. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: Phosphoric acid, triester with N-(2,3-dihydroxypropyl)-N,N-dimethyl-3-[(1-oxococo-alkyl)amino-1-propanaminium chloride.",
    "32936",
    "",
    []
  ],
  [
    "ing-cosing-75249",
    "cocamine",
    "Cocamine",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Antistatic, Surfactant - Emulsifying",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Antistatic, Surfactant - Emulsifying. (Amines, coco alkyl).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/61 (EC 1223/2009).",
    "EU CosIng Ref #75249 • CAS 61788-46-3 • EC 262-977-1 • Annex III/61. Chức năng công bố: Antistatic, Surfactant - Emulsifying. Mô tả kỹ thuật: Amines, coco alkyl.",
    "75249",
    "III/61",
    [
      "CAS 61788-46-3"
    ]
  ],
  [
    "ing-cosing-55402",
    "coccinia-indica-fruit-extract",
    "Coccinia Indica Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Coccinia Indica Fruit Extract is an extract of the fruit of Coccinia indica, Cucurbitaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55402. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Coccinia Indica Fruit Extract is an extract of the fruit of Coccinia indica, Cucurbitaceae.",
    "55402",
    "",
    []
  ],
  [
    "ing-cosing-87158",
    "coco-caprylate",
    "Coco-caprylate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87158 • CAS - • EC -. Chức năng công bố: Skin Conditioning - Emollient.",
    "87158",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-32955",
    "cocoalkonium-chloride",
    "Cocoalkonium Chloride",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antistatic, Hair Conditioning",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (Quaternary ammonium compounds, benzylcoco alkyldimethyl, chlorides).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/54 của EU CosIng.",
    "EU CosIng Ref #32955 • CAS 61789-71-7 • EC 263-080-8 • Annex V/54. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: Quaternary ammonium compounds, benzylcoco alkyldimethyl, chlorides.",
    "32955",
    "V/54",
    [
      "CAS 61789-71-7"
    ]
  ],
  [
    "ing-cosing-75277",
    "cocoglycerides",
    "Cocoglycerides",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Glycerides, coco).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75277 • CAS 92045-31-3 • EC 295-412-2. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Glycerides, coco.",
    "75277",
    "",
    [
      "CAS 92045-31-3"
    ]
  ],
  [
    "ing-cosing-75280",
    "coconut-acid",
    "Coconut Acid",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Skin Conditioning - Emollient",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Skin Conditioning - Emollient. (Fatty acids, coco).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75280 • CAS 61788-47-4 • EC 262-978-7. Chức năng công bố: Cleansing, Skin Conditioning - Emollient. Mô tả kỹ thuật: Fatty acids, coco.",
    "75280",
    "",
    [
      "CAS 61788-47-4"
    ]
  ],
  [
    "ing-cosing-94979",
    "cocos-nucifera-flower-extract",
    "Cocos Nucifera Flower Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Cocos Nucifera Flower Extract is the extract from the flowers of Cocos nucifera, Arecaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #94979 • CAS 8001-31-8 • EC 232-282-8. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Cocos Nucifera Flower Extract is the extract from the flowers of Cocos nucifera, Arecaceae..",
    "94979",
    "",
    [
      "CAS 8001-31-8"
    ]
  ],
  [
    "ing-cosing-55634",
    "cocos-nucifera-fruit-juice",
    "Cocos Nucifera Fruit Juice",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Hair Conditioning, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Humectant. (Cocos Nucifera Fruit Juice is the liquid expressed from the fruit of the Coconut, Cocos nucifera L., Palmaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55634 • CAS 8001-31-8 • EC 232-282-8. Chức năng công bố: Hair Conditioning, Humectant. Mô tả kỹ thuật: Cocos Nucifera Fruit Juice is the liquid expressed from the fruit of the Coconut, Cocos nucifera L., Palmaceae.",
    "55634",
    "",
    [
      "CAS 8001-31-8"
    ]
  ],
  [
    "ing-cosing-32980",
    "cocotrimonium-chloride",
    "Cocotrimonium Chloride",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antimicrobial, Antistatic",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antistatic. (Quaternary ammonium compounds, coco alkyltrimethyl, chlorides).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/44 của EU CosIng.",
    "EU CosIng Ref #32980 • CAS 61789-18-2 • EC 263-038-9 • Annex V/44. Chức năng công bố: Antimicrobial, Antistatic. Mô tả kỹ thuật: Quaternary ammonium compounds, coco alkyltrimethyl, chlorides.",
    "32980",
    "V/44",
    [
      "CAS 61789-18-2"
    ]
  ],
  [
    "ing-cosing-32991",
    "cocoyl-sarcosinamide-dea",
    "Cocoyl Sarcosinamide DEA",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning, Surfactant - Cleansing",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Surfactant - Cleansing. (Cocoyl Sarcosinamide DEA is the amide that conforms generally to the formula:).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #32991 • CAS 68938-05-6 • EC 273-112-2 • Annex III/60. Chức năng công bố: Hair Conditioning, Surfactant - Cleansing. Mô tả kỹ thuật: Cocoyl Sarcosinamide DEA is the amide that conforms generally to the formula:.",
    "32991",
    "III/60",
    [
      "CAS 68938-05-6"
    ]
  ],
  [
    "ing-cosing-82851",
    "codonopsis-lanceolata-extract",
    "Codonopsis Lanceolata Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Astringent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Codonopsis Lanceolata Extract is the extract of the whole plant, Codonopsis lanceolata, Campanulaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82851 • CAS - • EC -. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Codonopsis Lanceolata Extract is the extract of the whole plant, Codonopsis lanceolata, Campanulaceae.",
    "82851",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-39371",
    "coffea-arabica-fruit-extract",
    "Coffea Arabica Fruit Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning - Miscellaneous",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning - Miscellaneous. (Coffea Arabica Fruit Extract is an extract obtained from the fruits of Coffea arabica).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #39371 • CAS 84650-00-0 (generic) • EC 283-481-1. Chức năng công bố: Antioxidant, Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Coffea Arabica Fruit Extract is an extract obtained from the fruits of Coffea arabica..",
    "39371",
    "",
    [
      "CAS 84650-00-0 (generic)"
    ]
  ],
  [
    "ing-cosing-86104",
    "coffea-arabica-leaf-cell-extract",
    "Coffea Arabica Leaf Cell Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Coffea Arabica Leaf Cell Extract is the extract of a culture of the leaf cells of Coffea arabica L., Rubiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86104 • CAS 84650-00-0 • EC 283-481-1. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Coffea Arabica Leaf Cell Extract is the extract of a culture of the leaf cells of Coffea arabica L., Rubiaceae.",
    "86104",
    "",
    [
      "CAS 84650-00-0"
    ]
  ],
  [
    "ing-cosing-83652",
    "colloidal-platinum",
    "Colloidal Platinum",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antimicrobial, Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Antioxidant. (Colloidal Platinum is the product obtained by the suspension of platinum in water).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83652 • CAS 7440-06-4 • EC 231-116-1. Chức năng công bố: Antimicrobial, Antioxidant. Mô tả kỹ thuật: Colloidal Platinum is the product obtained by the suspension of platinum in water..",
    "83652",
    "",
    [
      "CAS 7440-06-4"
    ]
  ],
  [
    "ing-cosing-84084",
    "commelina-communis-flower-leaf-stem-extract",
    "Commelina Communis Flower/Leaf/Stem Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Commelina Communis Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of Commelina communis L., Commelinaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84084 • CAS - • EC -. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Commelina Communis Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of Commelina communis L., Commelinaceae.",
    "84084",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-41425",
    "commiphora-erythrea-glabrescens-gum-extract",
    "Commiphora Erythrea Glabrescens Gum Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Opoponax. Commiphora Erythrea Glabrescens Gum Extract is an extract obtained by solvent extraction or steam distillation from the gum exudat).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/183 (EC 1223/2009).",
    "EU CosIng Ref #41425 • CAS 93686-00-1 / 100084-96-6 • EC 297-649-7 / 309-134-7 • Annex III/183. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Opoponax. Commiphora Erythrea Glabrescens Gum Extract is an extract obtained by solvent extraction or steam distillation from the gum exudate of the C.",
    "41425",
    "III/183",
    [
      "CAS 93686-00-1 / 100084-96-6"
    ]
  ],
  [
    "ing-cosing-39375",
    "commiphora-erythrea-glabrescens-gum-oil",
    "Commiphora Erythrea Glabrescens Gum Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Opoponax Oil. Commiphora Erythrea Glabrescens Gum Oil is an essential oil distilled from the gum exudate of the Commiphora erythrea var. gla).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/183 (EC 1223/2009).",
    "EU CosIng Ref #39375 • CAS 93686-00-1 / 100084-96-6 • EC 297-649-7 / 309-134-7 • Annex III/183. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Opoponax Oil. Commiphora Erythrea Glabrescens Gum Oil is an essential oil distilled from the gum exudate of the Commiphora erythrea var. glabrescens, .",
    "39375",
    "III/183",
    [
      "CAS 93686-00-1 / 100084-96-6"
    ]
  ],
  [
    "ing-cosing-55682",
    "convolvulus-arvensis-flower-leaf-stem-extract",
    "Convolvulus Arvensis Flower/Leaf/Stem Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Convolvulus Arvensis Flower/Leaf/Stem Extract is an extract of the flowers, leaves and stems of the Small With-Weed, Convolvulus arvensis L).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55682 • CAS 89997-90-0 • EC 289-727-4. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Convolvulus Arvensis Flower/Leaf/Stem Extract is an extract of the flowers, leaves and stems of the Small With-Weed, Convolvulus arvensis L., Convolvu.",
    "55682",
    "",
    [
      "CAS 89997-90-0"
    ]
  ],
  [
    "ing-cosing-86842",
    "convolvulus-arvensis-leaf-cell-extract",
    "Convolvulus Arvensis Leaf Cell Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Convolvulus Arvensis Leaf Cell Extract is the extract of a culture of the leaf cells of Convolvulus arvensis L., Convolvulaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86842 • CAS 89997-90-0 • EC 289-727-4. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Convolvulus Arvensis Leaf Cell Extract is the extract of a culture of the leaf cells of Convolvulus arvensis L., Convolvulaceae.",
    "86842",
    "",
    [
      "CAS 89997-90-0"
    ]
  ],
  [
    "ing-cosing-55683",
    "copernicia-cerifera-cera",
    "Copernicia Cerifera Cera",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Film Forming, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Skin Conditioning. (Copernicia Cerifera Cera is a wax obtained from the leaves and leaf buds of Copernicia cerifera, Palmaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55683 • CAS 8015-86-9 • EC 232-399-4. Chức năng công bố: Film Forming, Skin Conditioning. Mô tả kỹ thuật: Copernicia Cerifera Cera is a wax obtained from the leaves and leaf buds of Copernicia cerifera, Palmaceae..",
    "55683",
    "",
    [
      "CAS 8015-86-9"
    ]
  ],
  [
    "ing-cosing-91028",
    "copernicia-cerifera-wax",
    "Copernicia Cerifera Wax",
    "Thành phần điều hòa da (CosIng)",
    "Depilatory",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Depilatory. (Copernicia Cerifera (Carnauba) Wax is a wax obtained from the leaves and leaf buds of Copernicia cerifera, Palmaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #91028 • CAS 8015-86-9 • EC 232-399-4. Chức năng công bố: Depilatory. Mô tả kỹ thuật: Copernicia Cerifera (Carnauba) Wax is a wax obtained from the leaves and leaf buds of Copernicia cerifera, Palmaceae..",
    "91028",
    "",
    [
      "CAS 8015-86-9"
    ]
  ],
  [
    "ing-cosing-33025",
    "copper-acetyl-tyrosinate-methylsilanol",
    "Copper Acetyl Tyrosinate Methylsilanol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (N-Acetyl-dl-tyrosine, reaction products with methylsilanol, copper salts).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33025 • CAS 131044-77-4. Chức năng công bố: Humectant. Mô tả kỹ thuật: N-Acetyl-dl-tyrosine, reaction products with methylsilanol, copper salts.",
    "33025",
    "",
    [
      "CAS 131044-77-4"
    ]
  ],
  [
    "ing-cosing-33028",
    "copper-gluconate",
    "Copper Gluconate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Protecting. (Copper di-D-gluconate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33028 • CAS 527-09-3 • EC 208-408-2. Chức năng công bố: Skin Conditioning, Skin Protecting. Mô tả kỹ thuật: Copper di-D-gluconate.",
    "33028",
    "",
    [
      "CAS 527-09-3"
    ]
  ],
  [
    "ing-cosing-91806",
    "copper-palmitoyl-heptapeptide-14",
    "Copper Palmitoyl Heptapeptide-14",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Copper Palmitoyl Heptapeptide-14 is the copper salt of the product formed by the reaction of palmitic acid and Heptapeptide-14).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #91806. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Copper Palmitoyl Heptapeptide-14 is the copper salt of the product formed by the reaction of palmitic acid and Heptapeptide-14..",
    "91806",
    "",
    []
  ],
  [
    "ing-cosing-75479",
    "copper-pca",
    "Copper PCA",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (L-Proline, 5-oxo-, copper salt (2:1)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75479 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: L-Proline, 5-oxo-, copper salt (2:1).",
    "75479",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-33030",
    "copper-pca-methylsilanol",
    "Copper PCA Methylsilanol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (5-Oxo-L-proline, reaction products with methylsilanol, copper salts).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33030 • CAS 131044-78-5. Chức năng công bố: Humectant. Mô tả kỹ thuật: 5-Oxo-L-proline, reaction products with methylsilanol, copper salts.",
    "33030",
    "",
    [
      "CAS 131044-78-5"
    ]
  ],
  [
    "ing-cosing-55686",
    "copper-picolinate",
    "Copper Picolinate",
    "Hoạt chất làm dịu da (CosIng)",
    "Oral Care, Soothing",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Oral Care, Soothing. (2-Pyridinecarboxylic acid, copper complex dihydrate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55686 • CAS 27744-35-0. Chức năng công bố: Oral Care, Soothing. Mô tả kỹ thuật: 2-Pyridinecarboxylic acid, copper complex dihydrate.",
    "55686",
    "",
    [
      "CAS 27744-35-0"
    ]
  ],
  [
    "ing-cosing-84087",
    "copper-pyridoxal-5-phosphate",
    "Copper Pyridoxal 5-Phosphate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Copper Pyridoxal 5-Phosphate is the copper salt of Pyridoxal 5-Phosphate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84087 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Copper Pyridoxal 5-Phosphate is the copper salt of Pyridoxal 5-Phosphate.",
    "84087",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-33031",
    "copper-sulfate",
    "Copper Sulfate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Copper sulphate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33031 • CAS 7758-98-7 • EC 231-847-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Copper sulphate.",
    "33031",
    "",
    [
      "CAS 7758-98-7"
    ]
  ],
  [
    "ing-cosing-98410",
    "copper-tripeptide-1-palmitamide",
    "Copper Tripeptide-1 Palmitamide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Copper Tripeptide-1 Palmitamide is the complex formed by copper with Tripeptide-1 in which the terminal lysine is modified by palmitic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #98410 • CAS 2133832-31-0. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Copper Tripeptide-1 Palmitamide is the complex formed by copper with Tripeptide-1 in which the terminal lysine is modified by palmitic acid..",
    "98410",
    "",
    [
      "CAS 2133832-31-0"
    ]
  ],
  [
    "ing-cosing-33034",
    "corallina-officinalis-extract",
    "Corallina Officinalis Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Corallina Officinalis Extract is an extract of the Alga, Corallina officinalis L., Corallinaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33034 • CAS 89997-92-2 • EC 289-730-0. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Corallina Officinalis Extract is an extract of the Alga, Corallina officinalis L., Corallinaceae.",
    "33034",
    "",
    [
      "CAS 89997-92-2"
    ]
  ],
  [
    "ing-cosing-88563",
    "cordyceps-militaris-ferment-filtrate",
    "Cordyceps Militaris Ferment Filtrate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Cordyceps Militaris Ferment Filtrate is a filtrate of the product obtained by the fermentation of Cordyceps militaris).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88563 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Cordyceps Militaris Ferment Filtrate is a filtrate of the product obtained by the fermentation of Cordyceps militaris..",
    "88563",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-39387",
    "coriandrum-sativum-leaf-extract",
    "Coriandrum Sativum Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antimicrobial, Skin Conditioning - Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Skin Conditioning - Humectant. (Coriander Sativum Leaf Extract is the extract of the leaves of the Coriander, Coriandrum sativum L., Apiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #39387 • CAS 84775-50-8 • EC 283-880-0. Chức năng công bố: Antimicrobial, Skin Conditioning - Humectant. Mô tả kỹ thuật: Coriander Sativum Leaf Extract is the extract of the leaves of the Coriander, Coriandrum sativum L., Apiaceae.",
    "39387",
    "",
    [
      "CAS 84775-50-8"
    ]
  ],
  [
    "ing-cosing-84907",
    "coriolus-versicolor-extract",
    "Coriolus Versicolor Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Coriolus Versicolor Extract is the extract of the fruiting body of the mushroom, Coriolus versicolor).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84907 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Coriolus Versicolor Extract is the extract of the fruiting body of the mushroom, Coriolus versicolor.",
    "84907",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-75489",
    "corn-glycerides",
    "Corn Glycerides",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Glycerides, corn-oil mono- and di-).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75489 • CAS 85536-08-9 • EC 287-489-6. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Glycerides, corn-oil mono- and di-.",
    "75489",
    "",
    [
      "CAS 85536-08-9"
    ]
  ],
  [
    "ing-cosing-33045",
    "corn-starch-acrylamide-sodium-acrylate-copolymer",
    "Corn Starch/Acrylamide/Sodium Acrylate Copolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Antistatic, Film Forming",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antistatic, Film Forming. (Corn-starch, reaction products with 2-propenamide and sodium 2-propenoate).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #33045 • Annex III/66. Chức năng công bố: Antistatic, Film Forming. Mô tả kỹ thuật: Corn-starch, reaction products with 2-propenamide and sodium 2-propenoate.",
    "33045",
    "III/66",
    []
  ],
  [
    "ing-cosing-55701",
    "cornamide-dea",
    "Cornamide DEA",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Surfactant - Cleansing, Surfactant - Foam Boosting",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Foam Boosting. (Cornamide DEA is a mixture of ethanolamides of Corn Acid).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #55701 • Annex III/60. Chức năng công bố: Surfactant - Cleansing, Surfactant - Foam Boosting. Mô tả kỹ thuật: Cornamide DEA is a mixture of ethanolamides of Corn Acid.",
    "55701",
    "III/60",
    []
  ],
  [
    "ing-cosing-55702",
    "cornamide-cocamide-dea",
    "Cornamide/Cocamide DEA",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Surfactant - Cleansing, Surfactant - Foam Boosting",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Foam Boosting. (Cornamide/Cocamide DEA is the diethanolamide of a mixture of Coconut Acid and the fatty acid obtained from Zea Mays Oil).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/60 (EC 1223/2009).",
    "EU CosIng Ref #55702 • Annex III/60. Chức năng công bố: Surfactant - Cleansing, Surfactant - Foam Boosting. Mô tả kỹ thuật: Cornamide/Cocamide DEA is the diethanolamide of a mixture of Coconut Acid and the fatty acid obtained from Zea Mays Oil.",
    "55702",
    "III/60",
    []
  ],
  [
    "ing-cosing-82918",
    "cornus-controversa-leaf-extract",
    "Cornus Controversa Leaf Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Astringent",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Cornus Controversa Leaf Extract is the extract of the leaves of the Giant Dogwood, Cornus controversa, Cornaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82918 • CAS - • EC -. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Cornus Controversa Leaf Extract is the extract of the leaves of the Giant Dogwood, Cornus controversa, Cornaceae.",
    "82918",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86238",
    "cornus-controversa-wood-extract",
    "Cornus Controversa Wood Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Cornus Controversa Wood Extract is the extract of the wood of Cornus controversa, Cornaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86238 • CAS - • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Cornus Controversa Wood Extract is the extract of the wood of Cornus controversa, Cornaceae.",
    "86238",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86671",
    "corydalis-yanhusuo-extract",
    "Corydalis Yanhusuo Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Corydalis Yanhusuo Extract is the extract of the whole plant, Corydalis yanhusuo, Papaveraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86671 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Corydalis Yanhusuo Extract is the extract of the whole plant, Corydalis yanhusuo, Papaveraceae.",
    "86671",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55499",
    "corylus-avellana-seed-oil",
    "Corylus Avellana Seed Oil",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (Corylus Avellana Seed Oil is the oil expressed from the nuts of the Hazelnut, Corylus avellana L., Betulaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #55499 • CAS 84012-21-5 / 185630-72-2 • EC 281-667-7 / -. Chức năng công bố: Fragrance. Mô tả kỹ thuật: Corylus Avellana Seed Oil is the oil expressed from the nuts of the Hazelnut, Corylus avellana L., Betulaceae.",
    "55499",
    "",
    [
      "CAS 84012-21-5 / 185630-72-2"
    ]
  ],
  [
    "ing-cosing-55503",
    "corynanthe-yohimbe-bark-extract",
    "Corynanthe Yohimbe Bark Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Corynanthe Yohimbe Bark Extract is an extract of the bark Corynanthe yohimbe, Rubiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55503 • CAS 85117-22-2 • EC 285-574-2. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Corynanthe Yohimbe Bark Extract is an extract of the bark Corynanthe yohimbe, Rubiaceae.",
    "55503",
    "",
    [
      "CAS 85117-22-2"
    ]
  ],
  [
    "ing-cosing-88664",
    "crataegus-cuneata-fruit-powder",
    "Crataegus Cuneata Fruit Powder",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Crataegus Cuneata Fruit Powder is the powder obtained from the dried, ground fruit of Crataegus cuneata, Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88664 • CAS 223748-91-2 • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Crataegus Cuneata Fruit Powder is the powder obtained from the dried, ground fruit of Crataegus cuneata, Rosaceae.",
    "88664",
    "",
    [
      "CAS 223748-91-2"
    ]
  ],
  [
    "ing-cosing-55520",
    "creatine",
    "Creatine",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Glycine, N-(Aminoiminomethyl)-N-Methyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55520 • CAS 57-00-1 / 6020-87-7 • EC 200-306-6 / -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Glycine, N-(Aminoiminomethyl)-N-Methyl-.",
    "55520",
    "",
    [
      "CAS 57-00-1 / 6020-87-7"
    ]
  ],
  [
    "ing-cosing-100271",
    "cresyl-methoxycinnamate",
    "Cresyl Methoxycinnamate",
    "Màng lọc chống nắng UV (CosIng)",
    "Light Stabilizer, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Uv Absorber. (Cresyl Methoxycinnamate is the organic compound that conforms to the formula).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #100271 • CAS 431067-87-7. Chức năng công bố: Light Stabilizer, Uv Absorber. Mô tả kỹ thuật: Cresyl Methoxycinnamate is the organic compound that conforms to the formula.",
    "100271",
    "",
    [
      "CAS 431067-87-7"
    ]
  ],
  [
    "ing-cosing-93532",
    "crocetin",
    "Crocetin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (CI 75100,2,4,6,8,10,12,14-Hexadecaheptaenedioic acid, 2,6,11,15-tetramethyl-, (2E,4E,6E,8E,10E,12E,14E)-,Natural Yellow 6).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93532 • CAS 504-39-2,27876-94-4 • EC 248-708-0. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: CI 75100,2,4,6,8,10,12,14-Hexadecaheptaenedioic acid, 2,6,11,15-tetramethyl-, (2E,4E,6E,8E,10E,12E,14E)-,Natural Yellow 6.",
    "93532",
    "",
    [
      "CAS 504-39-2,27876-94-4"
    ]
  ],
  [
    "ing-cosing-96114",
    "crocin",
    "Crocin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Colorant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Colorant. (\\b-D-Glucopyranose, 6-O-.beta.-D-glucopyranosyl-, 1,1'-[(2E,4E,6E,8E,10E,12E,14E)-2,6,11,15-tetramethyl-2,4,6,8,10,12,14-hexadecaheptaenedio).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96114 • CAS 42553-65-1 • EC 255-881-6. Chức năng công bố: Antioxidant, Colorant. Mô tả kỹ thuật: \\b-D-Glucopyranose, 6-O-.beta.-D-glucopyranosyl-, 1,1'-[(2E,4E,6E,8E,10E,12E,14E)-2,6,11,15-tetramethyl-2,4,6,8,10,12,14-hexadecaheptaenedioate] or Bi.",
    "96114",
    "",
    [
      "CAS 42553-65-1"
    ]
  ],
  [
    "ing-cosing-87503",
    "crocus-sativus-stigma-extract",
    "Crocus Sativus Stigma Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning - Miscellaneous",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning - Miscellaneous. (Crocus Sativus Stigma Extract is the extract of the stigmas of the saffron, Crocus sativus L., Iridaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87503 • CAS 84604-17-1 • EC 283-295-0. Chức năng công bố: Antioxidant, Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Crocus Sativus Stigma Extract is the extract of the stigmas of the saffron, Crocus sativus L., Iridaceae.",
    "87503",
    "",
    [
      "CAS 84604-17-1"
    ]
  ],
  [
    "ing-cosing-85042",
    "crotonaldehyde",
    "Crotonaldehyde",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Antioxidant, Fragrance",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Fragrance.",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/1065 (EC 1223/2009).",
    "EU CosIng Ref #85042 • CAS 123-73-9 / 4170-30-3 • EC 204-647-1 / 224-030-0 • Annex II/1065. Chức năng công bố: Antioxidant, Fragrance.",
    "85042",
    "II/1065",
    [
      "CAS 123-73-9 / 4170-30-3"
    ]
  ],
  [
    "ing-cosing-93057",
    "cryptomeria-japonica-branch-leaf-extract",
    "Cryptomeria Japonica Branch/Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Cryptomeria Japonica Branch/Leaf Extract is the extract of the branches and leaves of Cryptomeria japonica, Cupressaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #93057 • CAS 91771-60-7 • EC 294-953-1. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Cryptomeria Japonica Branch/Leaf Extract is the extract of the branches and leaves of Cryptomeria japonica, Cupressaceae..",
    "93057",
    "",
    [
      "CAS 91771-60-7"
    ]
  ],
  [
    "ing-cosing-55594",
    "cryptomeria-japonica-leaf-extract",
    "Cryptomeria Japonica Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Cryptomeria Japonica Leaf Extract is an extract of the Japanese Cedar, Cryptomeria japonica (L.), Taxodiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55594 • CAS 91771-60-7 • EC 294-953-1. Chức năng công bố: Humectant. Mô tả kỹ thuật: Cryptomeria Japonica Leaf Extract is an extract of the Japanese Cedar, Cryptomeria japonica (L.), Taxodiaceae.",
    "55594",
    "",
    [
      "CAS 91771-60-7"
    ]
  ],
  [
    "ing-cosing-95858",
    "cryptomeria-japonica-stem-extract",
    "Cryptomeria Japonica Stem Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Cryptomeria Japonica Stem Extract is the extract of the stems of Cryptomeria japonica, Cupressaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #95858 • CAS 91771-60-7. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Cryptomeria Japonica Stem Extract is the extract of the stems of Cryptomeria japonica, Cupressaceae..",
    "95858",
    "",
    [
      "CAS 91771-60-7"
    ]
  ],
  [
    "ing-cosing-83190",
    "cucumaria-frondosa-extract",
    "Cucumaria Frondosa Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Cucumaria Frondosa Extract is the extract of the whole sea cucumber, Cucumaria frondosa).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83190 • CAS - • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Cucumaria Frondosa Extract is the extract of the whole sea cucumber, Cucumaria frondosa.",
    "83190",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55598",
    "cucumis-melo-fruit-water",
    "Cucumis Melo Fruit Water",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Cucumis Melo Fruit Water is an aqueous solution of the steam distillate obtained from the fruit of Honey Melon, Cucumis melo L., Cucurbitace).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55598 • CAS 90063-94-8 • EC 290-054-3. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Cucumis Melo Fruit Water is an aqueous solution of the steam distillate obtained from the fruit of Honey Melon, Cucumis melo L., Cucurbitaceae.",
    "55598",
    "",
    [
      "CAS 90063-94-8"
    ]
  ],
  [
    "ing-cosing-33072",
    "cucumis-melo-juice",
    "Cucumis Melo Juice",
    "Hoạt chất làm dịu da (CosIng)",
    "Soothing",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Soothing. (Cucumis Melo Juice is the liquid expressed from the fresh pulp of the Honey Melon, Cucumis melo L., Cucurbitaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33072 • CAS 90063-94-8 • EC 290-054-3. Chức năng công bố: Soothing. Mô tả kỹ thuật: Cucumis Melo Juice is the liquid expressed from the fresh pulp of the Honey Melon, Cucumis melo L., Cucurbitaceae.",
    "33072",
    "",
    [
      "CAS 90063-94-8"
    ]
  ],
  [
    "ing-cosing-55600",
    "cucumis-melo-root-extract",
    "Cucumis Melo Root Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Cucumis Melo Root Extract is an extract of the roots of the Honey Melon, Cucumis melo L., Cucurbitaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55600 • CAS 90063-94-8 • EC 290-054-3. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Cucumis Melo Root Extract is an extract of the roots of the Honey Melon, Cucumis melo L., Cucurbitaceae.",
    "55600",
    "",
    [
      "CAS 90063-94-8"
    ]
  ],
  [
    "ing-cosing-55603",
    "cucumis-sativus-fruit-extract",
    "Cucumis Sativus Fruit Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Cucumis Sativus Fruit Extract is an extract of the fruit of the Cucumber, Cucumis sativus L., Cucurbitaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55603 • CAS 89998-01-6 • EC 289-738-4. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Cucumis Sativus Fruit Extract is an extract of the fruit of the Cucumber, Cucumis sativus L., Cucurbitaceae.",
    "55603",
    "",
    [
      "CAS 89998-01-6"
    ]
  ],
  [
    "ing-cosing-41426",
    "cuminum-cyminum-fruit-extract",
    "Cuminum Cyminum Fruit Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Cuminum Cyminum Fruit Extract is an extract obtained from the fruits of the Cumin, Cuminum cyminum L., Umbelliferae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/358 III/156 (EC 1223/2009).",
    "EU CosIng Ref #41426 • CAS 84775-51-9 • EC 283-881-6 • Annex II/358 III/156. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Cuminum Cyminum Fruit Extract is an extract obtained from the fruits of the Cumin, Cuminum cyminum L., Umbelliferae.",
    "41426",
    "II/358 III/156",
    [
      "CAS 84775-51-9"
    ]
  ],
  [
    "ing-cosing-41427",
    "cuminum-cyminum-fruit-oil",
    "Cuminum Cyminum Fruit Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Cuminum Cyminum Fruit Oil is an essential oil obtained from the fruits of the Cumin, Cuminum cyminum L., Umbelliferae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/358 III/156 (EC 1223/2009).",
    "EU CosIng Ref #41427 • CAS 84775-51-9 / 8014-13-9 • EC 283-881-6 / - • Annex II/358 III/156. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Cuminum Cyminum Fruit Oil is an essential oil obtained from the fruits of the Cumin, Cuminum cyminum L., Umbelliferae.",
    "41427",
    "II/358 III/156",
    [
      "CAS 84775-51-9 / 8014-13-9"
    ]
  ],
  [
    "ing-cosing-55613",
    "cuminum-cyminum-seed-extract",
    "Cuminum Cyminum Seed Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Cuminum Cyminum Seed Extract is an extract of the dried seeds of the Cumin, Cuminum cyminum L., Umbelliferae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/156 (EC 1223/2009).",
    "EU CosIng Ref #55613 • CAS 84775-51-9 • EC 283-881-6 • Annex III/156. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Cuminum Cyminum Seed Extract is an extract of the dried seeds of the Cumin, Cuminum cyminum L., Umbelliferae.",
    "55613",
    "III/156",
    [
      "CAS 84775-51-9"
    ]
  ],
  [
    "ing-cosing-55614",
    "cuminum-cyminum-seed-oil",
    "Cuminum Cyminum Seed Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Cuminum Cyminum Seed Oil is the volatile oil expressed form the seeds of the Cumin, Cuminum cyminum L., Umbelliferae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/156 (EC 1223/2009).",
    "EU CosIng Ref #55614 • CAS 84775-51-9 -- 8014-13-9 • EC 283-881-6 • Annex III/156. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Cuminum Cyminum Seed Oil is the volatile oil expressed form the seeds of the Cumin, Cuminum cyminum L., Umbelliferae.",
    "55614",
    "III/156",
    [
      "CAS 84775-51-9 -- 8014-13-9"
    ]
  ],
  [
    "ing-cosing-55615",
    "cuminum-cyminum-seed-powder",
    "Cuminum Cyminum Seed Powder",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Skin Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Cuminum Cyminum Seed Powder is the powder obtained from the dried, ground seeds of the Cumin, Cuminum cyminum L., Apiaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/156 (EC 1223/2009).",
    "EU CosIng Ref #55615 • CAS 84775-51-9 • EC 283-881-6 • Annex III/156. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Cuminum Cyminum Seed Powder is the powder obtained from the dried, ground seeds of the Cumin, Cuminum cyminum L., Apiaceae.",
    "55615",
    "III/156",
    [
      "CAS 84775-51-9"
    ]
  ],
  [
    "ing-cosing-55616",
    "cupressus-sempervirens-bark-extract",
    "Cupressus Sempervirens Bark Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Astringent, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Astringent, Perfuming. (Cupressus Sempervirens Bark Extract is an extract of the bark of the Cypress, Cupressus sempervirens L., Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/123 (EC 1223/2009).",
    "EU CosIng Ref #55616 • CAS 84696-07-1 • EC 283-626-9 • Annex III/123. Chức năng công bố: Astringent, Perfuming. Mô tả kỹ thuật: Cupressus Sempervirens Bark Extract is an extract of the bark of the Cypress, Cupressus sempervirens L., Pinaceae.",
    "55616",
    "III/123",
    [
      "CAS 84696-07-1"
    ]
  ],
  [
    "ing-cosing-33079",
    "cupressus-sempervirens-cone-extract",
    "Cupressus Sempervirens Cone Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming, Skin Conditioning",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming, Skin Conditioning. (Cupressus Sempervirens Cone Extract is an extract of the cones of the Cypress, Cupressus sempervirens L., Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/123 (EC 1223/2009).",
    "EU CosIng Ref #33079 • CAS 84696-07-1 • EC 283-626-9 • Annex III/123. Chức năng công bố: Perfuming, Skin Conditioning. Mô tả kỹ thuật: Cupressus Sempervirens Cone Extract is an extract of the cones of the Cypress, Cupressus sempervirens L., Pinaceae.",
    "33079",
    "III/123",
    [
      "CAS 84696-07-1"
    ]
  ],
  [
    "ing-cosing-55617",
    "cupressus-sempervirens-fruit-extract",
    "Cupressus Sempervirens Fruit Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Perfuming. (Cupressus Sempervirens Fruit Extract is an extract of the fruit of the Cypress, Cupressus sempervirens L., Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/123 (EC 1223/2009).",
    "EU CosIng Ref #55617 • CAS 84696-07-1 • EC 283-626-9 • Annex III/123. Chức năng công bố: Hair Conditioning, Perfuming. Mô tả kỹ thuật: Cupressus Sempervirens Fruit Extract is an extract of the fruit of the Cypress, Cupressus sempervirens L., Pinaceae.",
    "55617",
    "III/123",
    [
      "CAS 84696-07-1"
    ]
  ],
  [
    "ing-cosing-41428",
    "cupressus-sempervirens-leaf-extract",
    "Cupressus Sempervirens Leaf Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming, Skin Conditioning",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming, Skin Conditioning. (Cupressus Sempervirens Leaf Extract is the extract obtained from the leaves of the Cypress, Cupressus sempervirens L., Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/123 (EC 1223/2009).",
    "EU CosIng Ref #41428 • CAS 84696-07-1 • EC 283-626-9 • Annex III/123. Chức năng công bố: Perfuming, Skin Conditioning. Mô tả kỹ thuật: Cupressus Sempervirens Leaf Extract is the extract obtained from the leaves of the Cypress, Cupressus sempervirens L., Pinaceae.",
    "41428",
    "III/123",
    [
      "CAS 84696-07-1"
    ]
  ],
  [
    "ing-cosing-83058",
    "cupressus-sempervirens-leaf-oil",
    "Cupressus Sempervirens Leaf Oil",
    "Tinh dầu thơm thực vật (CosIng) [Cấm EU Annex II]",
    "Fragrance, Skin Conditioning - Miscellaneous",
    "essential_oil",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning - Miscellaneous. (Cupressus Sempervirens Leaf Oil is the volatile oil obtained from the leaves of Cupressus sempervirens).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/123 (EC 1223/2009).",
    "EU CosIng Ref #83058 • CAS 84696-07-1 • EC 283-626-9 • Annex III/123. Chức năng công bố: Fragrance, Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Cupressus Sempervirens Leaf Oil is the volatile oil obtained from the leaves of Cupressus sempervirens..",
    "83058",
    "III/123",
    [
      "CAS 84696-07-1"
    ]
  ],
  [
    "ing-cosing-55618",
    "cupressus-sempervirens-leaf-water",
    "Cupressus Sempervirens Leaf Water",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Skin Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Cupressus Sempervirens Leaf Water is an aqueous solution of the steam distillate obtained from the leaves of the Cypress, Cupressus sempervi).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/123 (EC 1223/2009).",
    "EU CosIng Ref #55618 • CAS 84696-07-1 • EC 283-626-9 • Annex III/123. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Cupressus Sempervirens Leaf Water is an aqueous solution of the steam distillate obtained from the leaves of the Cypress, Cupressus sempervirens L., C.",
    "55618",
    "III/123",
    [
      "CAS 84696-07-1"
    ]
  ],
  [
    "ing-cosing-55619",
    "cupressus-sempervirens-leaf-nut-stem-oil",
    "Cupressus Sempervirens Leaf/Nut/Stem Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Skin Conditioning",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (Cupressus Sempervirens Leaf/Nut/Stem Oil is a natural oil obtained from the leaves, nuts and stems the Cypress, Cupressus sempervirens L., P).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/123 (EC 1223/2009).",
    "EU CosIng Ref #55619 • CAS 84696-07-1 / 8013-86-3 • EC 283-626-9 /- • Annex III/123. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: Cupressus Sempervirens Leaf/Nut/Stem Oil is a natural oil obtained from the leaves, nuts and stems the Cypress, Cupressus sempervirens L., Pinaceae.",
    "55619",
    "III/123",
    [
      "CAS 84696-07-1 / 8013-86-3"
    ]
  ],
  [
    "ing-cosing-55620",
    "cupressus-sempervirens-leaf-stem-extract",
    "Cupressus Sempervirens Leaf/Stem Extract",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Skin Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Cupressus Sempervirens Leaf/Stem Extract is an extract of the leaves and stems of the Cypress, Cupressus sempervirens L., Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/123 (EC 1223/2009).",
    "EU CosIng Ref #55620 • CAS 84696-07-1 • EC 283-626-9 • Annex III/123. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Cupressus Sempervirens Leaf/Stem Extract is an extract of the leaves and stems of the Cypress, Cupressus sempervirens L., Pinaceae.",
    "55620",
    "III/123",
    [
      "CAS 84696-07-1"
    ]
  ],
  [
    "ing-cosing-83473",
    "cupressus-sempervirens-oil",
    "Cupressus Sempervirens Oil",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance. (Cupressus Sempervirens Oil is the volatile oil obtained from the whole plant, the Cypress, Cupressus sempervirens L., Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/123 (EC 1223/2009).",
    "EU CosIng Ref #83473 • CAS 84696-07-1 / 8013-86-3 • EC 283-626-9 / - • Annex III/123. Chức năng công bố: Fragrance. Mô tả kỹ thuật: Cupressus Sempervirens Oil is the volatile oil obtained from the whole plant, the Cypress, Cupressus sempervirens L., Pinaceae.",
    "83473",
    "III/123",
    [
      "CAS 84696-07-1 / 8013-86-3"
    ]
  ],
  [
    "ing-cosing-55621",
    "cupressus-sempervirens-seed-extract",
    "Cupressus Sempervirens Seed Extract",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming, Skin Conditioning",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming, Skin Conditioning. (Cupressus Sempervirens Seed Extract is an extract of the nuts of the Cypress, Cupressus sempervirens L., Pinaceae).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/123 (EC 1223/2009).",
    "EU CosIng Ref #55621 • CAS 84696-07-1 • EC 283-626-9 • Annex III/123. Chức năng công bố: Perfuming, Skin Conditioning. Mô tả kỹ thuật: Cupressus Sempervirens Seed Extract is an extract of the nuts of the Cypress, Cupressus sempervirens L., Pinaceae.",
    "55621",
    "III/123",
    [
      "CAS 84696-07-1"
    ]
  ],
  [
    "ing-cosing-55625",
    "curcuma-aromatica-leaf-extract",
    "Curcuma Aromatica Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Curcuma Aromatica Leaf Extract is the extract of the leaves of Curcuma aromatica, Zingiberaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55625 • CAS 94349-73-2 • EC 305-191-7. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Curcuma Aromatica Leaf Extract is the extract of the leaves of Curcuma aromatica, Zingiberaceae.",
    "55625",
    "",
    [
      "CAS 94349-73-2"
    ]
  ],
  [
    "ing-cosing-82491",
    "curcuma-zedoaria-leaf-extract",
    "Curcuma Zedoaria Leaf Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Curcuma Zedoaria Leaf Extract is the extract of the leaves of the Zedoary, Curcuma zedoaria, Zingiberaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82491 • CAS 84961-49-9 • EC 284-637-1. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Curcuma Zedoaria Leaf Extract is the extract of the leaves of the Zedoary, Curcuma zedoaria, Zingiberaceae.",
    "82491",
    "",
    [
      "CAS 84961-49-9"
    ]
  ],
  [
    "ing-cosing-55538",
    "curcumin",
    "Curcumin",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Antioxidant, Colorant",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Colorant. (1,7-bis(4-Hydroxy-3-methoxyphenyl)hepta-1,6-dien-3,5-dione, (E,E)- / (CI 75300)).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/114 của EU CosIng.",
    "EU CosIng Ref #55538 • CAS 458-37-7 • EC 207-280-5 • Annex IV/114. Chức năng công bố: Antioxidant, Colorant. Mô tả kỹ thuật: 1,7-bis(4-Hydroxy-3-methoxyphenyl)hepta-1,6-dien-3,5-dione, (E,E)- / (CI 75300).",
    "55538",
    "IV/114",
    [
      "CAS 458-37-7"
    ]
  ],
  [
    "ing-cosing-55541",
    "cyamopsis-tetragonoloba-symbiosome-extract",
    "Cyamopsis Tetragonoloba Symbiosome Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Cyamopsis Tetragonoloba Symbiosome Extract is an extract of the nodule of the roots of the Guar, Cyamopsis tetragonoloba (L.), Leguminosae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55541 • CAS 9000-30-0 • EC 232-536-8. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Cyamopsis Tetragonoloba Symbiosome Extract is an extract of the nodule of the roots of the Guar, Cyamopsis tetragonoloba (L.), Leguminosae.",
    "55541",
    "",
    [
      "CAS 9000-30-0"
    ]
  ],
  [
    "ing-cosing-86287",
    "cyathusal-b",
    "Cyathusal B",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86287 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Conditioning.",
    "86287",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-86288",
    "cyathusal-c",
    "Cyathusal C",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86288 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Conditioning.",
    "86288",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-84179",
    "cyclic-lysophosphatidic-acid",
    "Cyclic Lysophosphatidic Acid",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84179 • CAS - • EC -. Chức năng công bố: Humectant.",
    "84179",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-75402",
    "cyclodextrin",
    "Cyclodextrin",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Absorbent, Chelating",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent, Chelating. (Cycloheptapentylose).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75402 • CAS 7585-39-9 / 12619-70-4 • EC 231-493-2. Chức năng công bố: Absorbent, Chelating. Mô tả kỹ thuật: Cycloheptapentylose.",
    "75402",
    "",
    [
      "CAS 7585-39-9 / 12619-70-4"
    ]
  ],
  [
    "ing-cosing-85918",
    "cyclodextrin-hydroxypropyltrimonium-chloride",
    "Cyclodextrin Hydroxypropyltrimonium Chloride",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Film Forming, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Humectant.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85918 • CAS - • EC -. Chức năng công bố: Film Forming, Humectant.",
    "85918",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83922",
    "cyclohexanediol-bis-ethylhexanoate",
    "Cyclohexanediol Bis-ethylhexanoate",
    "Thành phần điều hòa da (CosIng)",
    "Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bleaching. (2-Ethyl-Hexanoic Acid 2-(2-Ethyl-Hexanoyloxy)-Cyclohexyl Ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83922 • CAS - • EC -. Chức năng công bố: Bleaching. Mô tả kỹ thuật: 2-Ethyl-Hexanoic Acid 2-(2-Ethyl-Hexanoyloxy)-Cyclohexyl Ester.",
    "83922",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83921",
    "cyclohexanediol-bis-methylcrotonate",
    "Cyclohexanediol Bis-methylcrotonate",
    "Thành phần điều hòa da (CosIng)",
    "Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bleaching. (3-Methyl-2-Butenoic Acid 2-(3-Methyl-2-Butenoyloxy)-Cyclohexyl Ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83921 • CAS - • EC -. Chức năng công bố: Bleaching. Mô tả kỹ thuật: 3-Methyl-2-Butenoic Acid 2-(3-Methyl-2-Butenoyloxy)-Cyclohexyl Ester.",
    "83921",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83919",
    "cyclohexanediol-dicaprylate",
    "Cyclohexanediol Dicaprylate",
    "Thành phần điều hòa da (CosIng)",
    "Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bleaching. (trans-1,2-Bis-Octanoyloxy-cyclohexyl Ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83919 • CAS - • EC -. Chức năng công bố: Bleaching. Mô tả kỹ thuật: trans-1,2-Bis-Octanoyloxy-cyclohexyl Ester.",
    "83919",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88287",
    "cyclohexylglycerin",
    "Cyclohexylglycerin",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (1,2-Propanediol, 3-(cyclohexyloxy)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88287 • CAS 10305-41-6. Chức năng công bố: Humectant. Mô tả kỹ thuật: 1,2-Propanediol, 3-(cyclohexyloxy)-.",
    "88287",
    "",
    [
      "CAS 10305-41-6"
    ]
  ],
  [
    "ing-cosing-95045",
    "cyclohydroxyprolyl-serine",
    "Cyclohydroxyprolyl Serine",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Pyrrolo[1,2-a]pyrazine-1,4-dione, hexahydro-7-hydroxy-3-(hydroxymethyl)-, (3S,7R,8aS)-,(3S,7R,8aS)-Hexahydro-7-hydroxy-3-(hydroxymethyl)pyrr).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #95045 • CAS 211868-63-2. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Pyrrolo[1,2-a]pyrazine-1,4-dione, hexahydro-7-hydroxy-3-(hydroxymethyl)-, (3S,7R,8aS)-,(3S,7R,8aS)-Hexahydro-7-hydroxy-3-(hydroxymethyl)pyrrolo[1,2-a].",
    "95045",
    "",
    [
      "CAS 211868-63-2"
    ]
  ],
  [
    "ing-cosing-85626",
    "cyclopia-genistoides-flower-leaf-stem-extract",
    "Cyclopia Genistoides Flower/Leaf/Stem Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Cyclopia Genistoides Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of Cyclopia genistoides (L.), Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85626 • CAS 93348-14-2 • EC 297-154-6. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Cyclopia Genistoides Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of Cyclopia genistoides (L.), Fabaceae.",
    "85626",
    "",
    [
      "CAS 93348-14-2"
    ]
  ],
  [
    "ing-cosing-55551",
    "cyclopia-genistoides-leaf-extract",
    "Cyclopia Genistoides Leaf Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Cyclopia Genistoides Leaf Extract is the extract of the leaves of Cyclopia genistoides (L.), Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55551 • CAS 93348-14-2 • EC 297-154-6. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Cyclopia Genistoides Leaf Extract is the extract of the leaves of Cyclopia genistoides (L.), Fabaceae.",
    "55551",
    "",
    [
      "CAS 93348-14-2"
    ]
  ],
  [
    "ing-cosing-85613",
    "cyclopia-subternata-flower-leaf-stem-extract",
    "Cyclopia Subternata Flower/Leaf/Stem Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Cyclopia Subternata Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of Cyclopia subternata, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85613 • CAS - • EC -. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Cyclopia Subternata Flower/Leaf/Stem Extract is the extract of the flowers, leaves and stems of Cyclopia subternata, Fabaceae.",
    "85613",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-90873",
    "cyclopropylbimatoprost",
    "Cyclopropylbimatoprost",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (5-Heptenamide, N-cyclopropyl-7-[(1R,2R,3R,5S)-3,5-dihydroxy-2-[(1E,3S)-3-hydroxy-5-phenyl-1-penten-1-yl]cyclopentyl]-, (5Z)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #90873 • CAS 1138395-12-6. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 5-Heptenamide, N-cyclopropyl-7-[(1R,2R,3R,5S)-3,5-dihydroxy-2-[(1E,3S)-3-hydroxy-5-phenyl-1-penten-1-yl]cyclopentyl]-, (5Z)-.",
    "90873",
    "",
    [
      "CAS 1138395-12-6"
    ]
  ],
  [
    "ing-cosing-90874",
    "cyclopropylmethylbimatoprost",
    "Cyclopropylmethylbimatoprost",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (5-Heptenamide, N-(cyclopropylmethyl)-7-[(1R,2R,3R,5S)-3,5-dihydroxy-2-[(1E,3S)-3-hydroxy-5-phenyl-1-penten-1-yl]cyclopentyl]-, (5Z)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #90874 • CAS 1138395-10-4. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 5-Heptenamide, N-(cyclopropylmethyl)-7-[(1R,2R,3R,5S)-3,5-dihydroxy-2-[(1E,3S)-3-hydroxy-5-phenyl-1-penten-1-yl]cyclopentyl]-, (5Z)-.",
    "90874",
    "",
    [
      "CAS 1138395-10-4"
    ]
  ],
  [
    "ing-cosing-55553",
    "cyclotetraglucose",
    "Cyclotetraglucose",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Binding, Bulking",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Bulking. (D-Glucose, cyclic tetramer).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55553 • CAS 159640-28-5 • EC -. Chức năng công bố: Binding, Bulking. Mô tả kỹ thuật: D-Glucose, cyclic tetramer.",
    "55553",
    "",
    [
      "CAS 159640-28-5"
    ]
  ],
  [
    "ing-cosing-87294",
    "cyclotetrapeptide-24-aminocyclohexane-carboxylate",
    "Cyclotetrapeptide-24 Aminocyclohexane Carboxylate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Cyclo(1-aminocyclohexanecarbonyl-L-arginylglycyl-L-α-aspartyl-D-phenylalanyl)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87294 • CAS 197172-76-2 • EC -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Cyclo(1-aminocyclohexanecarbonyl-L-arginylglycyl-L-α-aspartyl-D-phenylalanyl).",
    "87294",
    "",
    [
      "CAS 197172-76-2"
    ]
  ],
  [
    "ing-cosing-84807",
    "cycnoches-cooperi-extract",
    "Cycnoches Cooperi Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning - Emollient. (Cycnoches Cooperi Extract is the extract of the whole plant of the orchid, Cycnoches cooperi, Orchidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84807 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Conditioning - Emollient. Mô tả kỹ thuật: Cycnoches Cooperi Extract is the extract of the whole plant of the orchid, Cycnoches cooperi, Orchidaceae.",
    "84807",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-87296",
    "cymbidium-erythraeum-flower-extract",
    "Cymbidium Erythraeum Flower Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Cymbidium Erythraeum Flower Extract is the extract of the flowers of Cymbidium erythraeum).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87296 • CAS - • EC -. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Cymbidium Erythraeum Flower Extract is the extract of the flowers of Cymbidium erythraeum.",
    "87296",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82829",
    "cymbidium-goeringii-extract",
    "Cymbidium Goeringii Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Astringent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Cymbidium Goeringii Extract is the extract of the whole plant, Cymbidium goeringii, Orchidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82829 • CAS - • EC -. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Cymbidium Goeringii Extract is the extract of the whole plant, Cymbidium goeringii, Orchidaceae.",
    "82829",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55558",
    "cymbidium-grandiflorum-root-extract",
    "Cymbidium Grandiflorum Root Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Cymbidium Grandiflorum Root Extract is the extract of the roots of Cymbidium grandiflorum, Orchidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55558 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Cymbidium Grandiflorum Root Extract is the extract of the roots of Cymbidium grandiflorum, Orchidaceae.",
    "55558",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85883",
    "cymbidium-kanran-extract",
    "Cymbidium Kanran Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Astringent",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Cymbidium Kanran Extract is the extract of the whole plant, Cymbidium kanran, Orchidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85883 • CAS - • EC -. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Cymbidium Kanran Extract is the extract of the whole plant, Cymbidium kanran, Orchidaceae.",
    "85883",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85884",
    "cymbidium-lancifolium-extract",
    "Cymbidium Lancifolium Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Astringent",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Astringent. (Cymbidium Lancifolium Extract is the extract of the whole plant, Cymbidium lancifolium, Orchidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85884 • CAS - • EC -. Chức năng công bố: Antioxidant, Astringent. Mô tả kỹ thuật: Cymbidium Lancifolium Extract is the extract of the whole plant, Cymbidium lancifolium, Orchidaceae.",
    "85884",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-91000",
    "cymbopogon-bombycinus-leaf-extract",
    "Cymbopogon Bombycinus Leaf Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Cymbopogon Bombycinus Leaf Extract is the extract of the leaves of Cymbopogon bombycinus, Poaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #91000 • CAS 1415551-73-3. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Cymbopogon Bombycinus Leaf Extract is the extract of the leaves of Cymbopogon bombycinus, Poaceae..",
    "91000",
    "",
    [
      "CAS 1415551-73-3"
    ]
  ],
  [
    "ing-cosing-39457",
    "cymbopogon-citratus-leaf-oil",
    "Cymbopogon Citratus Leaf Oil",
    "Tinh dầu thơm thực vật (CosIng)",
    "Fragrance, Perfuming",
    "essential_oil",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Lemon Grass Oil; Indian Verbena Oil; Indian Melissa Oil. Cymbopogon Citratus Leaf Oil is an essential oil obtained from the leaves of the Le).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #39457 • CAS 89998-14-1 • EC 289-752-0. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Lemon Grass Oil; Indian Verbena Oil; Indian Melissa Oil. Cymbopogon Citratus Leaf Oil is an essential oil obtained from the leaves of the Lemon Grass,.",
    "39457",
    "",
    [
      "CAS 89998-14-1"
    ]
  ],
  [
    "ing-cosing-55559",
    "cymbopogon-citratus-leaf-powder",
    "Cymbopogon Citratus Leaf Powder",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Cymbopogon Citratus Leaf Powder is the powder obtained from the dried, ground leaves of the Lemon Grass, Cymbopogon citratus, Poaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55559 • CAS 89998-14-1 • EC 289-752-0. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Cymbopogon Citratus Leaf Powder is the powder obtained from the dried, ground leaves of the Lemon Grass, Cymbopogon citratus, Poaceae.",
    "55559",
    "",
    [
      "CAS 89998-14-1"
    ]
  ],
  [
    "ing-cosing-96455",
    "cymbopogon-citratus-leaf-water",
    "Cymbopogon Citratus Leaf Water",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Cymbopogon Citratus Leaf Water is the aqueous solution of the steam distillates obtained from the leaves of Cymbopogon citratus, Poaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96455 • CAS 89998-14-1 • EC 289-752-0. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Cymbopogon Citratus Leaf Water is the aqueous solution of the steam distillates obtained from the leaves of Cymbopogon citratus, Poaceae..",
    "96455",
    "",
    [
      "CAS 89998-14-1"
    ]
  ],
  [
    "ing-cosing-75418",
    "cymbopogon-schoenanthus-extract",
    "Cymbopogon Schoenanthus Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning, Soothing",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Soothing. (Cymbopogon Schoenanthus Extract is an extract of the Lemon Grass, Cymbopogon schoenanthus (L.), Poaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75418 • CAS 89998-16-3 • EC 289-754-1. Chức năng công bố: Skin Conditioning, Soothing. Mô tả kỹ thuật: Cymbopogon Schoenanthus Extract is an extract of the Lemon Grass, Cymbopogon schoenanthus (L.), Poaceae.",
    "75418",
    "",
    [
      "CAS 89998-16-3"
    ]
  ],
  [
    "ing-cosing-84197",
    "cynara-cardunculus-seed-oil",
    "Cynara Cardunculus Seed Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning - Emollient. (Cynara Cardunculus Seed Oil is the oil expressed from the seeds of the Cardoon, Cynara Cardunculus L., Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84197 • CAS 93165-00-5 • EC 296-883-7. Chức năng công bố: Antioxidant, Skin Conditioning - Emollient. Mô tả kỹ thuật: Cynara Cardunculus Seed Oil is the oil expressed from the seeds of the Cardoon, Cynara Cardunculus L., Asteraceae.",
    "84197",
    "",
    [
      "CAS 93165-00-5"
    ]
  ],
  [
    "ing-cosing-55563",
    "cynara-scolymus-leaf-extract",
    "Cynara Scolymus Leaf Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Cynara Scolymus Leaf Extract is an extract of the leaves of the Artichoke, Cynara scolymus L., Compositae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55563 • CAS 84012-14-6 • EC 281-659-3. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Cynara Scolymus Leaf Extract is an extract of the leaves of the Artichoke, Cynara scolymus L., Compositae.",
    "55563",
    "",
    [
      "CAS 84012-14-6"
    ]
  ],
  [
    "ing-cosing-86652",
    "cyperus-papyrus-leaf-cell-extract",
    "Cyperus Papyrus Leaf Cell Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Cyperus Papyrus Leaf Cell Extract is the extract of a culture of the leaf cells of Cyperus papyrus L., Cyperaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86652 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Cyperus Papyrus Leaf Cell Extract is the extract of a culture of the leaf cells of Cyperus papyrus L., Cyperaceae.",
    "86652",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-33116",
    "cysteamine-hcl",
    "Cysteamine Hcl",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Hair Waving Or Straightening",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Waving Or Straightening. (Mercaptamine hydrochloride).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33116 • CAS 156-57-0 • EC 205-858-1. Chức năng công bố: Antioxidant, Hair Waving Or Straightening. Mô tả kỹ thuật: Mercaptamine hydrochloride.",
    "33116",
    "",
    [
      "cysteamine hydrochloride",
      "CAS 156-57-0"
    ]
  ],
  [
    "ing-cosing-98179",
    "cysteamine-thioglycolate",
    "Cysteamine Thioglycolate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Hair Waving Or Straightening",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Waving Or Straightening. (Cysteamine Thioglycolate is the salt of Thioglycolic Acid and Cysteamine that conforms to the formula:).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/2a (EC 1223/2009).",
    "EU CosIng Ref #98179 • CAS 2368928-49-6 • Annex III/2a. Chức năng công bố: Hair Waving Or Straightening. Mô tả kỹ thuật: Cysteamine Thioglycolate is the salt of Thioglycolic Acid and Cysteamine that conforms to the formula:.",
    "98179",
    "III/2a",
    [
      "CAS 2368928-49-6"
    ]
  ],
  [
    "ing-cosing-75422",
    "cysteine",
    "Cysteine",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antioxidant, Antistatic",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Antistatic. (L-Cysteine).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75422 • CAS 52-90-4 / 3374-22-9 • EC 200-158-2 / 222-160-2. Chức năng công bố: Antioxidant, Antistatic. Mô tả kỹ thuật: L-Cysteine.",
    "75422",
    "",
    [
      "CAS 52-90-4 / 3374-22-9"
    ]
  ],
  [
    "ing-cosing-75423",
    "cysteine-hcl",
    "Cysteine Hcl",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Cysteine hydrochloride).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75423 • CAS 52-89-1 • EC 200-157-7. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Cysteine hydrochloride.",
    "75423",
    "",
    [
      "cysteine hydrochloride",
      "CAS 52-89-1"
    ]
  ],
  [
    "ing-cosing-41007",
    "d-allo-ocimenol",
    "D-allo-ocimenol",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. ((R)-3,7-Dimethyl-1,6-octadien-3-ol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/84 (EC 1223/2009).",
    "EU CosIng Ref #41007 • CAS 126-91-0 • EC 204-811-2 • Annex III/84. Chức năng công bố: Perfuming. Mô tả kỹ thuật: (R)-3,7-Dimethyl-1,6-octadien-3-ol.",
    "41007",
    "III/84",
    [
      "CAS 126-91-0"
    ]
  ],
  [
    "ing-cosing-39555",
    "d-dihydrogeraniol",
    "D-dihydrogeraniol",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance. ((R)-3,7-Dimethyloct-6-en-1-ol).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/86 (EC 1223/2009).",
    "EU CosIng Ref #39555 • CAS 1117-61-9 • EC 214-250-5 • Annex III/86. Chức năng công bố: Fragrance. Mô tả kỹ thuật: (R)-3,7-Dimethyloct-6-en-1-ol.",
    "39555",
    "III/86",
    [
      "CAS 1117-61-9"
    ]
  ],
  [
    "ing-cosing-88263",
    "daedalea-dickinsii-mycelium-ferment-filtrate",
    "Daedalea Dickinsii Mycelium Ferment Filtrate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Humectant. (Daedalea Dickinsii Mycelium Ferment Filtrate is a filtrate of the product obtained by the fermentation of the mycelium of Daedalea dickinsii).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88263 • CAS - • EC -. Chức năng công bố: Antioxidant, Humectant. Mô tả kỹ thuật: Daedalea Dickinsii Mycelium Ferment Filtrate is a filtrate of the product obtained by the fermentation of the mycelium of Daedalea dickinsii..",
    "88263",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-55585",
    "daucus-carota-sativa-root-extract",
    "Daucus Carota Sativa Root Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Daucus Carota Sativa Root Extract is an extract of the roots of the Carrot, Daucus carota L. var. sativa, Umbelliferae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55585 • CAS 84929-61-3 • EC 284-545-1. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Daucus Carota Sativa Root Extract is an extract of the roots of the Carrot, Daucus carota L. var. sativa, Umbelliferae.",
    "55585",
    "",
    [
      "CAS 84929-61-3"
    ]
  ],
  [
    "ing-cosing-55582",
    "daucus-carota-sativa-root-protoplasts",
    "Daucus Carota Sativa Root Protoplasts",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Daucus Carota sATIVA Root Protoplasts are the protoplasts obtained from the roots of the carrot, Daucus carota L., Apiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55582 • CAS 84929-61-3 • EC 284-545-1. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Daucus Carota sATIVA Root Protoplasts are the protoplasts obtained from the roots of the carrot, Daucus carota L., Apiaceae.",
    "55582",
    "",
    [
      "CAS 84929-61-3"
    ]
  ],
  [
    "ing-cosing-55589",
    "daucus-carota-sativa-seed-oil",
    "Daucus Carota Sativa Seed Oil",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Skin Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (Daucus Carota Sativa Seed Oil is the oil obtained from the seed of the carrot, Daucus carota L. var. sativa, Umbelliferae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #55589 • CAS 8015-88-1 / 84929-61-3 • EC - / 284-545-1. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: Daucus Carota Sativa Seed Oil is the oil obtained from the seed of the carrot, Daucus carota L. var. sativa, Umbelliferae.",
    "55589",
    "",
    [
      "CAS 8015-88-1 / 84929-61-3"
    ]
  ],
  [
    "ing-cosing-94061",
    "davidsonia-jerseyana-fruit-extract",
    "Davidsonia Jerseyana Fruit Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Davidsonia Jerseyana Fruit Extract is the extract of the fruit of Davidsonia jerseyana, Cunoniaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #94061 • CAS 1174401-42-3. Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Davidsonia Jerseyana Fruit Extract is the extract of the fruit of Davidsonia jerseyana, Cunoniaceae..",
    "94061",
    "",
    [
      "CAS 1174401-42-3"
    ]
  ],
  [
    "ing-cosing-99545",
    "davidsonia-jerseyana-fruit-powder",
    "Davidsonia Jerseyana Fruit Powder",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antioxidant, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Conditioning. (Davidsonia Jerseyana Fruit Powder is the powder obtained from the dried, ground fruit of Davidsonia jerseyana).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #99545 • CAS 1174401-42-3 (generic). Chức năng công bố: Antioxidant, Hair Conditioning. Mô tả kỹ thuật: Davidsonia Jerseyana Fruit Powder is the powder obtained from the dried, ground fruit of Davidsonia jerseyana..",
    "99545",
    "",
    [
      "CAS 1174401-42-3 (generic)"
    ]
  ],
  [
    "ing-cosing-33146",
    "dea-methoxycinnamate",
    "Dea-methoxycinnamate",
    "Màng lọc chống nắng UV (CosIng) [Cấm EU Annex II]",
    "Uv Absorber",
    "uv_filter",
    "high",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (p-Methoxycinnamic acid, compound with 2,2'-iminodiethanol (1:1)).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/411 (EC 1223/2009).",
    "EU CosIng Ref #33146 • CAS 56265-46-4 • EC 260-082-0 • Annex II/411. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: p-Methoxycinnamic acid, compound with 2,2'-iminodiethanol (1:1).",
    "33146",
    "II/411",
    [
      "CAS 56265-46-4"
    ]
  ],
  [
    "ing-cosing-85744",
    "decapeptide-12",
    "Decapeptide-12",
    "Thành phần điều hòa da (CosIng)",
    "Bleaching, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bleaching, Skin Conditioning. (Decapeptide-12 is a synthetic peptide consisting of arginine, lysine, serine, tryptophan, and tyrosine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85744 • CAS - • EC -. Chức năng công bố: Bleaching, Skin Conditioning. Mô tả kỹ thuật: Decapeptide-12 is a synthetic peptide consisting of arginine, lysine, serine, tryptophan, and tyrosine.",
    "85744",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-84102",
    "decapeptide-6",
    "Decapeptide-6",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Decapeptide-6 is a synthetic peptide consisting of aspartic acid, glutamic acid, leucine, lysine and tyrosine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84102 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Decapeptide-6 is a synthetic peptide consisting of aspartic acid, glutamic acid, leucine, lysine and tyrosine.",
    "84102",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-90875",
    "dechloro-cyclopropylcloprostenolamide",
    "Dechloro Cyclopropylcloprostenolamide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (5-Heptenamide, N-cyclopropyl-7-[(1R,2R,3R,5S)-3,5-dihydroxy-2-[(1E,3R)-3-hydroxy-4-phenoxy-1-buten-1-yl]cyclopentyl]-, (5Z)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #90875 • CAS 1138395-11-5. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 5-Heptenamide, N-cyclopropyl-7-[(1R,2R,3R,5S)-3,5-dihydroxy-2-[(1E,3R)-3-hydroxy-4-phenoxy-1-buten-1-yl]cyclopentyl]-, (5Z)-.",
    "90875",
    "",
    [
      "CAS 1138395-11-5"
    ]
  ],
  [
    "ing-cosing-90872",
    "dechloro-cyclopropylmethylcloprostenolamide",
    "Dechloro Cyclopropylmethylcloprostenolamide",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (5-Heptenamide, N-(cyclopropylmethyl)-7-[(1R,2R,3R,5S)-3,5-dihydroxy-2-[(1E,3R)-3-hydroxy-4-phenoxy-1-buten-1-yl]cyclopentyl]-, (5Z)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #90872 • CAS 1138395-09-1. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 5-Heptenamide, N-(cyclopropylmethyl)-7-[(1R,2R,3R,5S)-3,5-dihydroxy-2-[(1E,3R)-3-hydroxy-4-phenoxy-1-buten-1-yl]cyclopentyl]-, (5Z)-.",
    "90872",
    "",
    [
      "CAS 1138395-09-1"
    ]
  ],
  [
    "ing-cosing-94646",
    "decursin",
    "Decursin",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antioxidant, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (2-Butenoic acid, 3-methyl-, (7S)-7,8-dihydro-8,8-dimethyl-2-oxo-2H,6H-pyrano[3,2-g]-1-benzopyran-7-yl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #94646 • CAS 5928-25-6. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: 2-Butenoic acid, 3-methyl-, (7S)-7,8-dihydro-8,8-dimethyl-2-oxo-2H,6H-pyrano[3,2-g]-1-benzopyran-7-yl ester.",
    "94646",
    "",
    [
      "CAS 5928-25-6"
    ]
  ],
  [
    "ing-cosing-83889",
    "decursinol",
    "Decursinol",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (2H, 6H-Benzo[1,2-b:5,4-b']Dipyran-2-one, 7,8-Dihydro-7-Hydroxy-8,8-Dimethyl).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83889 • CAS 23458-02-8 • EC -. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: 2H, 6H-Benzo[1,2-b:5,4-b']Dipyran-2-one, 7,8-Dihydro-7-Hydroxy-8,8-Dimethyl.",
    "83889",
    "",
    [
      "CAS 23458-02-8"
    ]
  ],
  [
    "ing-cosing-75500",
    "decyl-alcohol",
    "Decyl Alcohol",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Skin Conditioning - Emollient",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning - Emollient. (Decan-1-ol).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75500 • CAS 112-30-1 • EC 203-956-9. Chức năng công bố: Fragrance, Skin Conditioning - Emollient. Mô tả kỹ thuật: Decan-1-ol.",
    "75500",
    "",
    [
      "CAS 112-30-1"
    ]
  ],
  [
    "ing-cosing-75504",
    "decyl-mercaptomethylimidazole",
    "Decyl Mercaptomethylimidazole",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Antistatic",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Antistatic. (IMIDAZOLE, 2-DECYL-1-MERCAPTOMETHYL-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75504 • CAS - • EC -. Chức năng công bố: Antioxidant, Antistatic. Mô tả kỹ thuật: IMIDAZOLE, 2-DECYL-1-MERCAPTOMETHYL-.",
    "75504",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-75506",
    "decyl-oleate",
    "Decyl Oleate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Decyl oleate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75506 • CAS 3687-46-5 • EC 222-981-6. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Decyl oleate.",
    "75506",
    "",
    [
      "CAS 3687-46-5"
    ]
  ],
  [
    "ing-cosing-55718",
    "decylene-glycol",
    "Decylene Glycol",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (1,2-Decanediol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55718 • CAS 1119-86-4 • EC 214-288-2. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: 1,2-Decanediol.",
    "55718",
    "",
    [
      "CAS 1119-86-4"
    ]
  ],
  [
    "ing-cosing-87298",
    "delta-damascone",
    "Delta-damascone",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (2-Buten-1-one, 1-(2,6,6-trimethyl-3-cyclohexen-1-yl)-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/161 (EC 1223/2009).",
    "EU CosIng Ref #87298 • CAS 57378-68-4 • EC 260-709-8 • Annex III/161. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: 2-Buten-1-one, 1-(2,6,6-trimethyl-3-cyclohexen-1-yl)-.",
    "87298",
    "III/161",
    [
      "CAS 57378-68-4"
    ]
  ],
  [
    "ing-cosing-55725",
    "demethoxycurcumin",
    "Demethoxycurcumin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (1-(4-Hydroxy-3-methoxyphenyl)-7-(4-hydroxyphenyl)-hepta-1,6-dien-3,5-dione).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55725 • CAS 22608-11-3. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 1-(4-Hydroxy-3-methoxyphenyl)-7-(4-hydroxyphenyl)-hepta-1,6-dien-3,5-dione.",
    "55725",
    "",
    [
      "CAS 22608-11-3"
    ]
  ],
  [
    "ing-cosing-87123",
    "dendrobium-huoshanense-leaf-stem-extract",
    "Dendrobium Huoshanense Leaf/Stem Extract",
    "Thành phần điều hòa da (CosIng)",
    "Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bleaching. (Dendrobium Huoshanense Leaf/Stem Extract is the extract of the leaves and stems of Dendrobium huoshanense, Orchidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87123 • CAS - • EC -. Chức năng công bố: Bleaching. Mô tả kỹ thuật: Dendrobium Huoshanense Leaf/Stem Extract is the extract of the leaves and stems of Dendrobium huoshanense, Orchidaceae.",
    "87123",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-87299",
    "dendrobium-moniliforme-leaf-stem-extract",
    "Dendrobium Moniliforme Leaf/Stem Extract",
    "Thành phần điều hòa da (CosIng)",
    "Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bleaching. (Dendrobium Moniliforme Leaf/Stem Extract is the extract of the leaves and stems of Dendrobium moniliforme (L.), Orchidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87299 • CAS - • EC -. Chức năng công bố: Bleaching. Mô tả kỹ thuật: Dendrobium Moniliforme Leaf/Stem Extract is the extract of the leaves and stems of Dendrobium moniliforme (L.), Orchidaceae.",
    "87299",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-96868",
    "deoxycholic-acid",
    "Deoxycholic Acid",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. ((4R)-4-[(1R,3aS,3bR,5aR,7R,9aS,9bS,11S,11aR)-7,11-dihydroxy-9a,11a-dimethyl-hexadecahydro-1H-cyclopenta[a]phenanthren-1-yl]pentanoic acid (4).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96868 • CAS 83-44-3 • EC 201-478-5. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: (4R)-4-[(1R,3aS,3bR,5aR,7R,9aS,9bS,11S,11aR)-7,11-dihydroxy-9a,11a-dimethyl-hexadecahydro-1H-cyclopenta[a]phenanthren-1-yl]pentanoic acid (4R)-4-[(3R,.",
    "96868",
    "",
    [
      "CAS 83-44-3"
    ]
  ],
  [
    "ing-cosing-87127",
    "deschampsia-antarctica-leaf-extract",
    "Deschampsia Antarctica Leaf Extract",
    "Màng lọc chống nắng UV (CosIng)",
    "Antioxidant, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Uv Absorber. (Deschampsia Antarctica Leaf Extract is the extract of the leaves of Deschampsia antarctica, Poaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87127 • CAS - • EC -. Chức năng công bố: Antioxidant, Uv Absorber. Mô tả kỹ thuật: Deschampsia Antarctica Leaf Extract is the extract of the leaves of Deschampsia antarctica, Poaceae.",
    "87127",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-33196",
    "dextran",
    "Dextran",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Binding, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Viscosity Controlling. (Dextran).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33196 • CAS 9004-54-0 • EC 232-677-5. Chức năng công bố: Binding, Viscosity Controlling. Mô tả kỹ thuật: Dextran.",
    "33196",
    "",
    [
      "CAS 9004-54-0"
    ]
  ],
  [
    "ing-cosing-75625",
    "dextrin-palmitate",
    "Dextrin Palmitate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Anticaking, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Anticaking, Surfactant - Cleansing. (Dextrin, Hexadecanoate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75625 • CAS 83271-10-7. Chức năng công bố: Anticaking, Surfactant - Cleansing. Mô tả kỹ thuật: Dextrin, Hexadecanoate.",
    "75625",
    "",
    [
      "CAS 83271-10-7"
    ]
  ],
  [
    "ing-cosing-75969",
    "di-t-butyl-hydroxybenzylidene-camphor",
    "Di-t-butyl Hydroxybenzylidene Camphor",
    "Màng lọc chống nắng UV (CosIng)",
    "Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Uv Absorber. (Bicyclo[2.2.1]heptan-2-one, 1,7,7-trimethyl-3-[(4-hydroxy-3,5-bis(1,1-dimethylethyl)phenyl)methylene]-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75969 • CAS 123013-10-5. Chức năng công bố: Uv Absorber. Mô tả kỹ thuật: Bicyclo[2.2.1]heptan-2-one, 1,7,7-trimethyl-3-[(4-hydroxy-3,5-bis(1,1-dimethylethyl)phenyl)methylene]-.",
    "75969",
    "",
    [
      "CAS 123013-10-5"
    ]
  ],
  [
    "ing-cosing-86411",
    "di-t-butyl-hydroxyphenylamino-bisoctylthiotriazine",
    "Di-t-butyl Hydroxyphenylamino Bisoctylthiotriazine",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Phenol, 4-[[4,6-bis(octylthio)-1,3,5-triazin-2-yl]amino]-2,6-bis(1,1-dimethylethyl)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86411 • CAS 991-84-4 • EC 213-590-1. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Phenol, 4-[[4,6-bis(octylthio)-1,3,5-triazin-2-yl]amino]-2,6-bis(1,1-dimethylethyl)-.",
    "86411",
    "",
    [
      "CAS 991-84-4"
    ]
  ],
  [
    "ing-cosing-33710",
    "di-t-butylhydroquinone",
    "Di-t-butylhydroquinone",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (2,5-Di-tert-butylhydroquinone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33710 • CAS 88-58-4 • EC 201-841-8. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 2,5-Di-tert-butylhydroquinone.",
    "33710",
    "",
    [
      "CAS 88-58-4"
    ]
  ],
  [
    "ing-cosing-55977",
    "di-tea-cocamide-diacetate",
    "Di-tea-cocamide Diacetate",
    "Chất làm sạch / Nhũ hóa (CosIng) [Cấm EU Annex II]",
    "Chelating, Cleansing",
    "surfactant",
    "high",
    0,
    "Công dụng theo EU CosIng: Chelating, Cleansing. (N-Cocoacyliminodiacetic acid, di(nitrilotrisethanol) salts).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/62 (EC 1223/2009).",
    "EU CosIng Ref #55977 • Annex III/62. Chức năng công bố: Chelating, Cleansing. Mô tả kỹ thuật: N-Cocoacyliminodiacetic acid, di(nitrilotrisethanol) salts.",
    "55977",
    "III/62",
    []
  ],
  [
    "ing-cosing-75650",
    "dibutyl-adipate",
    "Dibutyl Adipate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Film Forming, Plasticiser",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Plasticiser. (Dibutyl adipate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75650 • CAS 105-99-7 • EC 203-350-4. Chức năng công bố: Film Forming, Plasticiser. Mô tả kỹ thuật: Dibutyl adipate.",
    "75650",
    "",
    [
      "CAS 105-99-7"
    ]
  ],
  [
    "ing-cosing-75672",
    "dicaprylyl-ether",
    "Dicaprylyl Ether",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Dioctyl ether).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75672 • CAS 629-82-3 • EC 211-112-6. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Dioctyl ether.",
    "75672",
    "",
    [
      "CAS 629-82-3"
    ]
  ],
  [
    "ing-cosing-33272",
    "didecyldimonium-chloride",
    "Didecyldimonium Chloride",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Antistatic, Hair Conditioning",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (Didecyldimethylammonium chloride).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #33272 • CAS 7173-51-5 • EC 230-525-2. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: Didecyldimethylammonium chloride.",
    "33272",
    "",
    [
      "CAS 7173-51-5"
    ]
  ],
  [
    "ing-cosing-33301",
    "diethylhexyl-butamido-triazone",
    "Diethylhexyl Butamido Triazone",
    "Màng lọc chống nắng UV (CosIng)",
    "Light Stabilizer, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Uv Absorber. (Benzoic acid, 4,4'-[[6-[[4-[[(1,1-dimethylethyl)amino]carbonyl]phenyl]amino]-1,3,5-triazine-2,4-diyl]diimino]bis-, -bis(2-ethylhexyl)ester).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục VI/17 của EU CosIng.",
    "EU CosIng Ref #33301 • CAS 154702-15-5 • Annex VI/17. Chức năng công bố: Light Stabilizer, Uv Absorber. Mô tả kỹ thuật: Benzoic acid, 4,4'-[[6-[[4-[[(1,1-dimethylethyl)amino]carbonyl]phenyl]amino]-1,3,5-triazine-2,4-diyl]diimino]bis-, -bis(2-ethylhexyl)ester.",
    "33301",
    "VI/17",
    [
      "Iscotrizinol (USAN)",
      "CAS 154702-15-5"
    ]
  ],
  [
    "ing-cosing-75723",
    "diethylhexyl-sodium-sulfosuccinate",
    "Diethylhexyl Sodium Sulfosuccinate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Surfactant - Cleansing. (Docusate sodium).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75723 • CAS 577-11-7 • EC 209-406-4. Chức năng công bố: Cleansing, Surfactant - Cleansing. Mô tả kỹ thuật: Docusate sodium.",
    "75723",
    "",
    [
      "CAS 577-11-7"
    ]
  ],
  [
    "ing-cosing-55849",
    "diethylhexyl-syringylidenemalonate",
    "Diethylhexyl Syringylidenemalonate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Protecting. (Propanedioic Acid, [(4-Hydroxy-3,5-Dimethoxyphenyl)Methylene]-, Bis(2-Ethylhexyl) Ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55849 • CAS 444811-29-4. Chức năng công bố: Skin Protecting. Mô tả kỹ thuật: Propanedioic Acid, [(4-Hydroxy-3,5-Dimethoxyphenyl)Methylene]-, Bis(2-Ethylhexyl) Ester.",
    "55849",
    "",
    [
      "CAS 444811-29-4"
    ]
  ],
  [
    "ing-cosing-75548",
    "dihydrocholeth-30",
    "Dihydrocholeth-30",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Cholestan-3-ol, ethoxylated (30 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75548. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Cholestan-3-ol, ethoxylated (30 mol EO average molar ratio).",
    "75548",
    "",
    []
  ],
  [
    "ing-cosing-95979",
    "diisooctyl-succinate",
    "Diisooctyl Succinate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Butanedioic acid, 1,4-diisooctyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #95979 • CAS 28880-24-2 • EC 249-282-9 (I). Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Butanedioic acid, 1,4-diisooctyl ester.",
    "95979",
    "",
    [
      "CAS 28880-24-2"
    ]
  ],
  [
    "ing-cosing-75609",
    "diisopropyl-adipate",
    "Diisopropyl Adipate",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Plasticiser",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Plasticiser. (Diisopropyl adipate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75609 • CAS 6938-94-9 • EC 230-072-0. Chức năng công bố: Fragrance, Plasticiser. Mô tả kỹ thuật: Diisopropyl adipate.",
    "75609",
    "",
    [
      "CAS 6938-94-9"
    ]
  ],
  [
    "ing-cosing-75613",
    "diisopropyl-sebacate",
    "Diisopropyl Sebacate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Plasticiser, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Plasticiser, Skin Conditioning. (Diisopropyl sebacate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75613 • CAS 7491-02-3 • EC 231-306-4. Chức năng công bố: Plasticiser, Skin Conditioning. Mô tả kỹ thuật: Diisopropyl sebacate.",
    "75613",
    "",
    [
      "CAS 7491-02-3"
    ]
  ],
  [
    "ing-cosing-55749",
    "dimethicone-crosspolymer",
    "Dimethicone Crosspolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Emulsion Stabilising, Hair Fixing",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Hair Fixing. (Siloxanes and silicones, di-Me, crosspolymers with C3-20 alkyl groups).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55749. Chức năng công bố: Emulsion Stabilising, Hair Fixing. Mô tả kỹ thuật: Siloxanes and silicones, di-Me, crosspolymers with C3-20 alkyl groups.",
    "55749",
    "",
    []
  ],
  [
    "ing-cosing-55785",
    "dimethicone-peg-10-15-crosspolymer",
    "Dimethicone/Peg-10/15 Crosspolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng)",
    "Film Forming, Opacifying",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Opacifying. (Dimethicone/PEG-10/15 Crosspolymer is a copolymer of dimethicone crosslinked with a mixture of PEG-10 and PEG-15 diallyl ethers).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55785. Chức năng công bố: Film Forming, Opacifying. Mô tả kỹ thuật: Dimethicone/PEG-10/15 Crosspolymer is a copolymer of dimethicone crosslinked with a mixture of PEG-10 and PEG-15 diallyl ethers.",
    "55785",
    "",
    []
  ],
  [
    "ing-cosing-33439",
    "dimethicone-vinyl-dimethicone-crosspolymer",
    "Dimethicone/Vinyl Dimethicone Crosspolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Skin Conditioning, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Viscosity Controlling. (Dimethicone/Vinyl Dimethicone Crosspolymer is a crosslinked dimethyl siloxane polymer (silicone elastomer) that is formed by the reaction be).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33439 • CAS 869736-22-1(1)/ 1121910-42-6(2)/ 156065-02-0(3)/ 1361557-91-6(4)/ 243137-53-3(5). Chức năng công bố: Skin Conditioning, Viscosity Controlling. Mô tả kỹ thuật: Dimethicone/Vinyl Dimethicone Crosspolymer is a crosslinked dimethyl siloxane polymer (silicone elastomer) that is formed by the reaction between Hydr.",
    "33439",
    "",
    []
  ],
  [
    "ing-cosing-75588",
    "dimethiconol",
    "Dimethiconol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antifoaming, Moisturising",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antifoaming, Moisturising. (Poly[oxy(dimethylsilylane)], .alpha.-hydro-.omega.-hydroxy-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75588 • CAS 31692-79-2 / 70131-67-8. Chức năng công bố: Antifoaming, Moisturising. Mô tả kỹ thuật: Poly[oxy(dimethylsilylane)], .alpha.-hydro-.omega.-hydroxy-.",
    "75588",
    "",
    [
      "CAS 31692-79-2 / 70131-67-8"
    ]
  ],
  [
    "ing-cosing-75870",
    "dimethyl-isosorbide",
    "Dimethyl Isosorbide",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Solvent, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Solvent, Viscosity Controlling. (1,4:3,6-Dianhydro-2,5-di-O-methyl-D-glucitol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75870 • CAS 5306-85-4 • EC 226-159-8. Chức năng công bố: Solvent, Viscosity Controlling. Mô tả kỹ thuật: 1,4:3,6-Dianhydro-2,5-di-O-methyl-D-glucitol.",
    "75870",
    "",
    [
      "CAS 5306-85-4"
    ]
  ],
  [
    "ing-cosing-75901",
    "dimethylsilanol-hyaluronate",
    "Dimethylsilanol Hyaluronate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Moisturising",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Moisturising. (Dimethylsilanol Hyaluronate is the ester of dimethylsilanol and hyaluronic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75901 • CAS 135507-00-5. Chức năng công bố: Humectant, Moisturising. Mô tả kỹ thuật: Dimethylsilanol Hyaluronate is the ester of dimethylsilanol and hyaluronic acid..",
    "75901",
    "",
    [
      "CAS 135507-00-5"
    ]
  ],
  [
    "ing-cosing-75927",
    "dipentaerythrityl-hexacaprylate-hexacaprate",
    "Dipentaerythrityl Hexacaprylate/Hexacaprate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning, Smoothing",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Smoothing. (Decanoic acid, ester with 2,2'-[oxybis(methylene)]bis[2-(hydroxymethyl)-1,3-propanediol] octanoate pentanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75927 • CAS 68130-24-5 • EC 268-581-5. Chức năng công bố: Skin Conditioning, Smoothing. Mô tả kỹ thuật: Decanoic acid, ester with 2,2'-[oxybis(methylene)]bis[2-(hydroxymethyl)-1,3-propanediol] octanoate pentanoate.",
    "75927",
    "",
    [
      "CAS 68130-24-5"
    ]
  ],
  [
    "ing-cosing-55964",
    "dipeptide-2",
    "Dipeptide-2",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Dipeptide-2 is the dipeptide composed of valine and tryptophan).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55964. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Dipeptide-2 is the dipeptide composed of valine and tryptophan.",
    "55964",
    "",
    []
  ],
  [
    "ing-cosing-75739",
    "dipotassium-phosphate",
    "Dipotassium Phosphate",
    "Chất điều chỉnh & đệm pH (CosIng)",
    "Anticorrosive, Buffering",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anticorrosive, Buffering. (Dipotassium hydrogenorthophosphate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75739 • CAS 7758-11-4 • EC 231-834-5. Chức năng công bố: Anticorrosive, Buffering. Mô tả kỹ thuật: Dipotassium hydrogenorthophosphate.",
    "75739",
    "",
    [
      "CAS 7758-11-4"
    ]
  ],
  [
    "ing-cosing-75827",
    "disodium-cocoyl-glutamate",
    "Disodium Cocoyl Glutamate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Surfactant - Cleansing. (L-Glutamic acid, N-coco acyl derivs., disodium salts).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75827 • CAS 68187-30-4 • EC 269-085-1. Chức năng công bố: Cleansing, Surfactant - Cleansing. Mô tả kỹ thuật: L-Glutamic acid, N-coco acyl derivs., disodium salts.",
    "75827",
    "",
    [
      "CAS 68187-30-4"
    ]
  ],
  [
    "ing-cosing-75765",
    "disodium-laureth-sulfosuccinate",
    "Disodium Laureth Sulfosuccinate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Foaming",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Foaming. (Poly(Oxy-1,2-Ethanediyl), .alpha.-(3-Carboxy-1-Oxo-3-Sulfopropyl)-.omega.-(Dodecyloxy)-, Disodium Salt).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75765 • CAS 39354-45-5 / 40754-59-4 / 42016-08-0 / 58450-52-5 / 68815-56-5 • EC - / 255-062-3 / - / - / -. Chức năng công bố: Cleansing, Foaming. Mô tả kỹ thuật: Poly(Oxy-1,2-Ethanediyl), .alpha.-(3-Carboxy-1-Oxo-3-Sulfopropyl)-.omega.-(Dodecyloxy)-, Disodium Salt.",
    "75765",
    "",
    []
  ],
  [
    "ing-cosing-75772",
    "disodium-lauroamphodiacetate",
    "Disodium Lauroamphodiacetate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Antistatic, Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antistatic, Cleansing. (Disodium 1-[2-(carboxymethoxy)ethyl]-1-(carboxymethyl)-4,5-dihydro-2-undecyl-1H-imidazolium hydroxide).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75772 • CAS 14350-97-1 • EC 238-306-3. Chức năng công bố: Antistatic, Cleansing. Mô tả kỹ thuật: Disodium 1-[2-(carboxymethoxy)ethyl]-1-(carboxymethyl)-4,5-dihydro-2-undecyl-1H-imidazolium hydroxide.",
    "75772",
    "",
    [
      "CAS 14350-97-1"
    ]
  ],
  [
    "ing-cosing-75776",
    "disodium-lauryl-sulfosuccinate",
    "Disodium Lauryl Sulfosuccinate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Foaming",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Foaming. (Disodium 4-dodecyl 2-sulphonatosuccinate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #75776 • CAS 13192-12-6 / 19040-44-9 / 26838-05-1 • EC 236-149-5 / 248-030-5. Chức năng công bố: Cleansing, Foaming. Mô tả kỹ thuật: Disodium 4-dodecyl 2-sulphonatosuccinate.",
    "75776",
    "",
    []
  ],
  [
    "ing-cosing-33650",
    "disodium-phosphate",
    "Disodium Phosphate",
    "Hương liệu / Tạo mùi (CosIng)",
    "Anticorrosive, Buffering",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Anticorrosive, Buffering. (Disodium hydrogenorthophosphate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #33650 • CAS 7558-79-4 / 7782-85-6 • EC 231-448-7 / -. Chức năng công bố: Anticorrosive, Buffering. Mô tả kỹ thuật: Disodium hydrogenorthophosphate.",
    "33650",
    "",
    [
      "sodium phosphate, dibasic",
      "CAS 7558-79-4 / 7782-85-6"
    ]
  ],
  [
    "ing-cosing-33659",
    "disodium-stearoyl-glutamate",
    "Disodium Stearoyl Glutamate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Hair Conditioning",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Hair Conditioning. (Disodium N-(1-oxooctadecyl)-L-glutamate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #33659 • CAS 38079-62-8 • EC 253-773-3. Chức năng công bố: Cleansing, Hair Conditioning. Mô tả kỹ thuật: Disodium N-(1-oxooctadecyl)-L-glutamate.",
    "33659",
    "",
    [
      "CAS 38079-62-8"
    ]
  ],
  [
    "ing-cosing-75950",
    "distarch-phosphate",
    "Distarch Phosphate",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Absorbent, Anticaking",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent, Anticaking. (Starch, phosphoric acid ester (2:1)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #75950 • CAS 55963-33-2. Chức năng công bố: Absorbent, Anticaking. Mô tả kỹ thuật: Starch, phosphoric acid ester (2:1).",
    "75950",
    "",
    [
      "CAS 55963-33-2"
    ]
  ],
  [
    "ing-cosing-33691",
    "disteardimonium-hectorite",
    "Disteardimonium Hectorite",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Light Stabilizer, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Viscosity Controlling. (1-Octadecanaminium, N,N-dimethyl-N-octadecyl-, chloride, reaction products with hectorite).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33691 • CAS 97280-96-1 • EC 306-493-1. Chức năng công bố: Light Stabilizer, Viscosity Controlling. Mô tả kỹ thuật: 1-Octadecanaminium, N,N-dimethyl-N-octadecyl-, chloride, reaction products with hectorite.",
    "33691",
    "",
    [
      "CAS 97280-96-1"
    ]
  ],
  [
    "ing-cosing-55972",
    "disteareth-100-ipdi",
    "Disteareth-100 Ipdi",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Viscosity Controlling. (Octadecylpoly(oxyethylene) 3-(octadecylpoly(oxyethylene)oxycarbonylaminomethyl)-3,5,5-trimethylcyclohexanecarbamate (100 mol EO average mola).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #55972 • CAS 53533-75-8. Chức năng công bố: Viscosity Controlling. Mô tả kỹ thuật: Octadecylpoly(oxyethylene) 3-(octadecylpoly(oxyethylene)oxycarbonylaminomethyl)-3,5,5-trimethylcyclohexanecarbamate (100 mol EO average molar ratio).",
    "55972",
    "",
    [
      "CAS 53533-75-8"
    ]
  ],
  [
    "ing-cosing-56093",
    "dodecene",
    "Dodecene",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Solvent",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Solvent. (1-Dodecene).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #56093 • CAS 112-41-4 • EC 203-968-4. Chức năng công bố: Fragrance, Solvent. Mô tả kỹ thuật: 1-Dodecene.",
    "56093",
    "",
    [
      "CAS 112-41-4"
    ]
  ],
  [
    "ing-cosing-56117",
    "echium-plantagineum-seed-oil",
    "Echium Plantagineum Seed Oil",
    "Dung môi hòa tan nền (CosIng)",
    "Skin Conditioning, Solvent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Solvent. (Echium Plantagineum Seed Oil is the fixed oil obtained from the seeds of the Echium plantagineum L., Boraginaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56117. Chức năng công bố: Skin Conditioning, Solvent. Mô tả kỹ thuật: Echium Plantagineum Seed Oil is the fixed oil obtained from the seeds of the Echium plantagineum L., Boraginaceae.",
    "56117",
    "",
    []
  ],
  [
    "ing-cosing-56118",
    "ecklonia-cava-extract",
    "Ecklonia Cava Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Ecklonia Cava Extract is an extract of the Alga, Ecklonia cava, Alariaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56118. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Ecklonia Cava Extract is an extract of the Alga, Ecklonia cava, Alariaceae.",
    "56118",
    "",
    []
  ],
  [
    "ing-cosing-56120",
    "eclipta-prostrata-leaf-extract",
    "Eclipta Prostrata Leaf Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Eclipta Prostrata Leaf Extract is an extract of the leaves of Eclipta prostrata L., Compositae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56120 • CAS 93165-22-1 • EC 296-907-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Eclipta Prostrata Leaf Extract is an extract of the leaves of Eclipta prostrata L., Compositae.",
    "56120",
    "",
    [
      "CAS 93165-22-1"
    ]
  ],
  [
    "ing-cosing-33793",
    "escin",
    "Escin",
    "Thành phần điều hòa da (CosIng)",
    "Tonic",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Tonic. (Escin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33793 • CAS 6805-41-0 • EC 229-880-6. Chức năng công bố: Tonic. Mô tả kỹ thuật: Escin.",
    "33793",
    "",
    [
      "CAS 6805-41-0"
    ]
  ],
  [
    "ing-cosing-87035",
    "ethylhexyl-methoxycrylene",
    "Ethylhexyl Methoxycrylene",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (2-Propenoic acid, 2-cyano-3-(4-methoxyphenyl)-3-phenyl-, 2-ethylhexyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87035 • CAS 947753-66-4 • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: 2-Propenoic acid, 2-cyano-3-(4-methoxyphenyl)-3-phenyl-, 2-ethylhexyl ester.",
    "87035",
    "",
    [
      "CAS 947753-66-4"
    ]
  ],
  [
    "ing-cosing-33894",
    "ethylhexyl-stearate",
    "Ethylhexyl Stearate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (2-Ethylhexyl stearate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33894 • CAS 22047-49-0 • EC 244-754-0. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: 2-Ethylhexyl stearate.",
    "33894",
    "",
    [
      "CAS 22047-49-0"
    ]
  ],
  [
    "ing-cosing-39967",
    "eugenia-caryophyllus-leaf-oil",
    "Eugenia Caryophyllus Leaf Oil",
    "Tinh dầu thơm thực vật (CosIng)",
    "Fragrance, Perfuming",
    "essential_oil",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Eugenia Caroyphyllus Leaf Oil is an essential oil steam-distilled from the leaves of the Clove, Eugenia caryophyllus, Myrtaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #39967 • CAS 8015-97-2 / 8000-34-8 / 84961-50-2 • EC - / - / 284-638-7. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Eugenia Caroyphyllus Leaf Oil is an essential oil steam-distilled from the leaves of the Clove, Eugenia caryophyllus, Myrtaceae.",
    "39967",
    "",
    [
      "CAS 8015-97-2 / 8000-34-8 / 84961-50-2"
    ]
  ],
  [
    "ing-cosing-33919",
    "faex-extract",
    "Faex Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Faex Extract is an extract of yeast).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33919 • CAS 8013-01-2 • EC 232-387-9. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Faex Extract is an extract of yeast.",
    "33919",
    "",
    [
      "CAS 8013-01-2"
    ]
  ],
  [
    "ing-cosing-56248",
    "fagus-sylvatica-bud-extract",
    "Fagus Sylvatica Bud Extract",
    "Thành phần điều hòa da (CosIng)",
    "Tonic",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Tonic. (Fagus Sylvatica Bud Extract is an extract of the the buds of the Beech, Fagus sylvatica L., Fagaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56248 • CAS 85251-65-6 • EC 286-477-8. Chức năng công bố: Tonic. Mô tả kỹ thuật: Fagus Sylvatica Bud Extract is an extract of the the buds of the Beech, Fagus sylvatica L., Fagaceae.",
    "56248",
    "",
    [
      "CAS 85251-65-6"
    ]
  ],
  [
    "ing-cosing-33947",
    "fomes-officinalis-extract",
    "Fomes Officinalis Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Protecting. (Fomes Officinalis Extract is an extract of the Mushroom White Agaric, Fomes officinalis, Polyporaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33947 • CAS 94465-74-4 • EC 305-358-4. Chức năng công bố: Skin Protecting. Mô tả kỹ thuật: Fomes Officinalis Extract is an extract of the Mushroom White Agaric, Fomes officinalis, Polyporaceae.",
    "33947",
    "",
    [
      "CAS 94465-74-4"
    ]
  ],
  [
    "ing-cosing-85219",
    "fructooligosaccharides",
    "Fructooligosaccharides",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Fructooligosaccharides are oligosaccharides produced enzymatically from sugar beets and consist chiefly of kestose, nystose and fructosyl ny).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85219 • CAS - • EC -. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Fructooligosaccharides are oligosaccharides produced enzymatically from sugar beets and consist chiefly of kestose, nystose and fructosyl nystose.",
    "85219",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-33960",
    "fructose",
    "Fructose",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Fructose).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #33960 • CAS 57-48-7 • EC 200-333-3. Chức năng công bố: Humectant. Mô tả kỹ thuật: Fructose.",
    "33960",
    "",
    [
      "CAS 57-48-7"
    ]
  ],
  [
    "ing-cosing-56174",
    "ginkgo-biloba-leaf-extract",
    "Ginkgo Biloba Leaf Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Ginkgo Biloba Leaf Extract is an extract of the leaves of Ginkgo biloba, Ginkgoaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56174 • CAS 90045-36-6 • EC 289-896-4. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Ginkgo Biloba Leaf Extract is an extract of the leaves of Ginkgo biloba, Ginkgoaceae.",
    "56174",
    "",
    [
      "CAS 90045-36-6"
    ]
  ],
  [
    "ing-cosing-34012",
    "glucose",
    "Glucose",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Glucose).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34012 • CAS 50-99-7 • EC 200-075-1. Chức năng công bố: Humectant. Mô tả kỹ thuật: Glucose.",
    "34012",
    "",
    [
      "dextrose",
      "CAS 50-99-7"
    ]
  ],
  [
    "ing-cosing-56225",
    "glucosylrutin",
    "Glucosylrutin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (4-G-alpha-D-glucopyranosylrutin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56225 • CAS 130603-71-3. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 4-G-alpha-D-glucopyranosylrutin.",
    "56225",
    "",
    [
      "CAS 130603-71-3"
    ]
  ],
  [
    "ing-cosing-34017",
    "glutamic-acid",
    "Glutamic Acid",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antistatic, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. ((S)-2-Aminopentanedioic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34017 • CAS 56-86-0 • EC 200-293-7. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: (S)-2-Aminopentanedioic acid.",
    "34017",
    "",
    [
      "glumatic acid",
      "CAS 56-86-0"
    ]
  ],
  [
    "ing-cosing-76277",
    "glycereth-26",
    "Glycereth-26",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Viscosity Controlling",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Viscosity Controlling. (Poly(oxy-1,2-ethanediyl)], .alpha.,.alpha.',.alpha.''-1,2,3-propanetriyltris[.omega.-hydroxy-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76277 • CAS 31694-55-0 • EC -. Chức năng công bố: Humectant, Viscosity Controlling. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl)], .alpha.,.alpha.',.alpha.''-1,2,3-propanetriyltris[.omega.-hydroxy-.",
    "76277",
    "",
    [
      "CAS 31694-55-0"
    ]
  ],
  [
    "ing-cosing-56203",
    "glyceryl-acrylate-acrylic-acid-copolymer",
    "Glyceryl Acrylate/Acrylic Acid Copolymer",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Viscosity Controlling",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Viscosity Controlling. (Glyceryl Acrylate/Acrylic Acid Copolymer is a copolymer of glyceryl acrylate and acrylic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56203. Chức năng công bố: Humectant, Viscosity Controlling. Mô tả kỹ thuật: Glyceryl Acrylate/Acrylic Acid Copolymer is a copolymer of glyceryl acrylate and acrylic acid.",
    "56203",
    "",
    []
  ],
  [
    "ing-cosing-76196",
    "glyceryl-behenate",
    "Glyceryl Behenate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning - Emollient, Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Surfactant - Emulsifying. (Docosanoic acid, monoester with glycerol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76196 • CAS 30233-64-8 / 6916-74-1 • EC 250-097-0. Chức năng công bố: Skin Conditioning - Emollient, Surfactant - Emulsifying. Mô tả kỹ thuật: Docosanoic acid, monoester with glycerol.",
    "76196",
    "",
    [
      "CAS 30233-64-8 / 6916-74-1"
    ]
  ],
  [
    "ing-cosing-34049",
    "glyceryl-caprylate",
    "Glyceryl Caprylate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning - Emollient, Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Surfactant - Emulsifying. (Octanoic acid, monoester with glycerol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34049 • CAS 26402-26-6 • EC 247-668-1. Chức năng công bố: Skin Conditioning - Emollient, Surfactant - Emulsifying. Mô tả kỹ thuật: Octanoic acid, monoester with glycerol.",
    "34049",
    "",
    [
      "CAS 26402-26-6"
    ]
  ],
  [
    "ing-cosing-34055",
    "glyceryl-dibehenate",
    "Glyceryl Dibehenate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (2-Hydroxypropane-1,3-diyl didocosanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34055 • CAS 94201-62-4 • EC 303-650-6. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: 2-Hydroxypropane-1,3-diyl didocosanoate.",
    "34055",
    "",
    [
      "CAS 94201-62-4"
    ]
  ],
  [
    "ing-cosing-34067",
    "glyceryl-distearate",
    "Glyceryl Distearate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Antistatic, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Skin Conditioning - Emollient. (Distearic acid, diester with glycerol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34067 • CAS 1323-83-7 • EC 215-359-0. Chức năng công bố: Antistatic, Skin Conditioning - Emollient. Mô tả kỹ thuật: Distearic acid, diester with glycerol.",
    "34067",
    "",
    [
      "CAS 1323-83-7"
    ]
  ],
  [
    "ing-cosing-86000",
    "glyceryl-glucoside",
    "Glyceryl Glucoside",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (alpha-D-Glucopyranoside, 2-Hydroxy-1-(Hydroxymethyl)ethyl).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86000 • CAS 22160-26-5 / 100402-60-6 • EC - / 309-496-6. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: alpha-D-Glucopyranoside, 2-Hydroxy-1-(Hydroxymethyl)ethyl.",
    "86000",
    "",
    [
      "CAS 22160-26-5 / 100402-60-6"
    ]
  ],
  [
    "ing-cosing-34074",
    "glyceryl-hydroxystearate",
    "Glyceryl Hydroxystearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning - Emollient, Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Surfactant - Emulsifying. (Hydroxyoctadecanoic acid, monoester with glycerol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34074 • CAS 1323-42-8 • EC 215-355-9. Chức năng công bố: Skin Conditioning - Emollient, Surfactant - Emulsifying. Mô tả kỹ thuật: Hydroxyoctadecanoic acid, monoester with glycerol.",
    "34074",
    "",
    [
      "CAS 1323-42-8"
    ]
  ],
  [
    "ing-cosing-76225",
    "glyceryl-isostearate",
    "Glyceryl Isostearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning - Emollient, Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Surfactant - Emulsifying. (Isooctadecanoic acid, monoester with glycerol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76225 • CAS 66085-00-5 / 32057-14-0 • EC 266-124-4. Chức năng công bố: Skin Conditioning - Emollient, Surfactant - Emulsifying. Mô tả kỹ thuật: Isooctadecanoic acid, monoester with glycerol.",
    "76225",
    "",
    [
      "CAS 66085-00-5 / 32057-14-0"
    ]
  ],
  [
    "ing-cosing-76237",
    "glyceryl-oleate",
    "Glyceryl Oleate",
    "Hương liệu / Tạo mùi (CosIng)",
    "Perfuming, Skin Conditioning - Emollient",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Perfuming, Skin Conditioning - Emollient. (Oleic acid, monoester with glycerol).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #76237 • CAS 25496-72-4 / 111-03-5 • EC 247-038-6. Chức năng công bố: Perfuming, Skin Conditioning - Emollient. Mô tả kỹ thuật: Oleic acid, monoester with glycerol.",
    "76237",
    "",
    [
      "CAS 25496-72-4 / 111-03-5"
    ]
  ],
  [
    "ing-cosing-76245",
    "glyceryl-polyacrylate",
    "Glyceryl Polyacrylate",
    "Chất tạo màng bảo vệ bề mặt (CosIng)",
    "Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming. (2-Propenoic acid, homopolymer, esters with 1,2,3-propanetriol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76245 • CAS 104365-75-5. Chức năng công bố: Film Forming. Mô tả kỹ thuật: 2-Propenoic acid, homopolymer, esters with 1,2,3-propanetriol.",
    "76245",
    "",
    [
      "CAS 104365-75-5"
    ]
  ],
  [
    "ing-cosing-76253",
    "glyceryl-stearate-citrate",
    "Glyceryl Stearate Citrate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (1,2,3-Propanetricarboxylic acid, 2-hydroxy-, ester with 1,2,3-propanetriol monooctadecanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76253 • CAS 55840-13-6 / 86418-55-5 • EC 259-855-5. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: 1,2,3-Propanetricarboxylic acid, 2-hydroxy-, ester with 1,2,3-propanetriol monooctadecanoate.",
    "76253",
    "",
    [
      "CAS 55840-13-6 / 86418-55-5"
    ]
  ],
  [
    "ing-cosing-34117",
    "glycine",
    "Glycine",
    "Chất điều chỉnh & đệm pH (CosIng)",
    "Antistatic, Buffering",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Buffering. (Glycine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34117 • CAS 56-40-6 • EC 200-272-2. Chức năng công bố: Antistatic, Buffering. Mô tả kỹ thuật: Glycine.",
    "34117",
    "",
    [
      "CAS 56-40-6"
    ]
  ],
  [
    "ing-cosing-91246",
    "glycine-max-oil",
    "Glycine Max Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Glycine Max (Soybean) Oil is the oil expressed from Glycine max, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #91246. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Glycine Max (Soybean) Oil is the oil expressed from Glycine max, Fabaceae..",
    "91246",
    "",
    []
  ],
  [
    "ing-cosing-98579",
    "glycine-soja-germ-extract",
    "Glycine Soja Germ Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning - Miscellaneous",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Miscellaneous. (Glycine Soja Germ Extract is the extract of the germ of Glycine soja. The accepted scientific name for Glycine soja is Glycine max).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #98579. Chức năng công bố: Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Glycine Soja Germ Extract is the extract of the germ of Glycine soja. The accepted scientific name for Glycine soja is Glycine max..",
    "98579",
    "",
    []
  ],
  [
    "ing-cosing-34121",
    "glycine-soja-oil",
    "Glycine Soja Oil",
    "Hương liệu / Tạo mùi (CosIng)",
    "Perfuming, Skin Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Perfuming, Skin Conditioning. (Glycine Soja Oil is the oil obtained from the soybean, Glycine soja, Leguminosae, by extraction or expression. It consists esentially of tri).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #34121 • CAS 8001-22-7 • EC 232-274-4. Chức năng công bố: Perfuming, Skin Conditioning. Mô tả kỹ thuật: Glycine Soja Oil is the oil obtained from the soybean, Glycine soja, Leguminosae, by extraction or expression. It consists esentially of triglycerides.",
    "34121",
    "",
    [
      "CAS 8001-22-7"
    ]
  ],
  [
    "ing-cosing-34125",
    "glycine-soja-sterols",
    "Glycine Soja Sterols",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Glycine Soja Sterol is a mixture of phytosterols obtained from the Soybean, Glycine soja, Leguminosae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34125 • CAS - • EC -. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Glycine Soja Sterol is a mixture of phytosterols obtained from the Soybean, Glycine soja, Leguminosae.",
    "34125",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-34134",
    "glycol-distearate",
    "Glycol Distearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Opacifying, Skin Conditioning",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Opacifying, Skin Conditioning. (Ethylene distearate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34134 • CAS 627-83-8 • EC 211-014-3. Chức năng công bố: Opacifying, Skin Conditioning. Mô tả kỹ thuật: Ethylene distearate.",
    "34134",
    "",
    [
      "CAS 627-83-8"
    ]
  ],
  [
    "ing-cosing-56458",
    "glycolipids",
    "Glycolipids",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Glycolipids are mixed substances which contain carbohydrates covalently attached to a lipid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56458. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Glycolipids are mixed substances which contain carbohydrates covalently attached to a lipid.",
    "56458",
    "",
    []
  ],
  [
    "ing-cosing-76480",
    "glycosphingolipids",
    "Glycosphingolipids",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning - Miscellaneous",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Miscellaneous. (Glycosphingolipids are Sphingolipids which contain a carbohydrate group covalently attached to the sphingolipid backbone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76480 • CAS 95119-86-1 /125712-73-4 / 308067-30-3 • EC - / - / -. Chức năng công bố: Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Glycosphingolipids are Sphingolipids which contain a carbohydrate group covalently attached to the sphingolipid backbone..",
    "76480",
    "",
    []
  ],
  [
    "ing-cosing-34152",
    "glycyrrhetinic-acid",
    "Glycyrrhetinic Acid",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Olean-12-en-29-oic acid, 3-hydroxy-11-oxo-, (3.beta., 20.beta.)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34152 • CAS 471-53-4 • EC 207-444-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Olean-12-en-29-oic acid, 3-hydroxy-11-oxo-, (3.beta., 20.beta.)-.",
    "34152",
    "",
    [
      "enoxolone",
      "CAS 471-53-4"
    ]
  ],
  [
    "ing-cosing-56466",
    "glycyrrhiza-inflata-root-extract",
    "Glycyrrhiza Inflata Root Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Glycyrrhiza Inflata Root Extract is an extract of the roots of Glycyrrhiza inflata, Leguminosae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56466. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Glycyrrhiza Inflata Root Extract is an extract of the roots of Glycyrrhiza inflata, Leguminosae.",
    "56466",
    "",
    []
  ],
  [
    "ing-cosing-34163",
    "gossypium-herbaceum-seed-extract",
    "Gossypium Herbaceum Seed Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Gossypium Herbaceum Seed Extract is an extract of the Cotton Seed, Gossypium herbaceum L., Malvaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34163 • CAS 223749-08-4 • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Gossypium Herbaceum Seed Extract is an extract of the Cotton Seed, Gossypium herbaceum L., Malvaceae.",
    "34163",
    "",
    [
      "CAS 223749-08-4"
    ]
  ],
  [
    "ing-cosing-96284",
    "hamamelis-virginiana-extract",
    "Hamamelis Virginiana Extract",
    "Thành phần điều hòa da (CosIng)",
    "Anti-Sebum, Astringent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Sebum, Astringent. (Hamamelis Virginiana Extract is the extract of the whole plant, Hamamelis virginiana, Hamamelidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #96284 • CAS 84696-19-5 • EC 283-637-9 (I). Chức năng công bố: Anti-Sebum, Astringent. Mô tả kỹ thuật: Hamamelis Virginiana Extract is the extract of the whole plant, Hamamelis virginiana, Hamamelidaceae..",
    "96284",
    "",
    [
      "CAS 84696-19-5"
    ]
  ],
  [
    "ing-cosing-56500",
    "hamamelis-virginiana-leaf-extract",
    "Hamamelis Virginiana Leaf Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Hamamelis Virginiana Leaf Extract is the extract of the leaves of the Witch hazel, Hamamelis virginiana L., Hamamelidaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56500 • CAS 84696-19-5 • EC 283-637-9. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Hamamelis Virginiana Leaf Extract is the extract of the leaves of the Witch hazel, Hamamelis virginiana L., Hamamelidaceae.",
    "56500",
    "",
    [
      "CAS 84696-19-5"
    ]
  ],
  [
    "ing-cosing-82798",
    "hamamelis-virginiana-leaf-water",
    "Hamamelis Virginiana Leaf Water",
    "Thành phần điều hòa da (CosIng)",
    "Astringent, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Astringent, Skin Conditioning. (Hamamelis Virginiana Leaf Water is an aqueous solution of the steam distillates obtained from the leaves of the Witch Hazel, Hamamelis virgi).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82798 • CAS 84696-19-5 • EC 283-637-9. Chức năng công bố: Astringent, Skin Conditioning. Mô tả kỹ thuật: Hamamelis Virginiana Leaf Water is an aqueous solution of the steam distillates obtained from the leaves of the Witch Hazel, Hamamelis virginiana L., .",
    "82798",
    "",
    [
      "CAS 84696-19-5"
    ]
  ],
  [
    "ing-cosing-34233",
    "hedychium-spicatum-extract",
    "Hedychium Spicatum Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Hedychium Spicatum Extract is an extract of the roots of Hedychium spicatum, Zingiberaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34233 • CAS 93455-95-9 • EC 297-383-1. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Hedychium Spicatum Extract is an extract of the roots of Hedychium spicatum, Zingiberaceae.",
    "34233",
    "",
    [
      "CAS 93455-95-9"
    ]
  ],
  [
    "ing-cosing-34237",
    "helianthus-annuus-seed-extract",
    "Helianthus Annuus Seed Extract",
    "Màng lọc chống nắng UV (CosIng)",
    "Hair Conditioning, Skin Conditioning - Miscellaneous",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning - Miscellaneous. (Helianthus Annuus Seed Extract is an extract of the seeds of the Sunflower, Helianthus annuus L., Compositae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34237 • CAS 84776-03-4 / 8001-21-6 • EC - / 232-273-9. Chức năng công bố: Hair Conditioning, Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Helianthus Annuus Seed Extract is an extract of the seeds of the Sunflower, Helianthus annuus L., Compositae.",
    "34237",
    "",
    [
      "CAS 84776-03-4 / 8001-21-6"
    ]
  ],
  [
    "ing-cosing-84941",
    "helianthus-annuus-sprout-extract",
    "Helianthus Annuus Sprout Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Helianthus Annuus Sprout Extract is the extract of the sprouts of the Sunflower, Helianthus annuus L., Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84941 • CAS 84776-03-4 / 8001-21-6 • EC - / 232-273-9. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Helianthus Annuus Sprout Extract is the extract of the sprouts of the Sunflower, Helianthus annuus L., Asteraceae.",
    "84941",
    "",
    [
      "CAS 84776-03-4 / 8001-21-6"
    ]
  ],
  [
    "ing-cosing-90225",
    "heptapeptide-15-palmitate",
    "Heptapeptide-15 Palmitate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Heptapeptide-15 Palmitate is the ester of palmitic acid and Heptapeptide-15).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #90225. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Heptapeptide-15 Palmitate is the ester of palmitic acid and Heptapeptide-15..",
    "90225",
    "",
    []
  ],
  [
    "ing-cosing-56363",
    "hesperidin-methyl-chalcone",
    "Hesperidin Methyl Chalcone",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (2-Propen-1-one,1-[4-[[6-O-(6-deoxy-alfa-L-mannopyranosyl)-beta-D-glucopyranosyl]oxy]-2-hydroxy-6-methoxyphenyl]-3-(3-hydroxy-4-methoxyphenyl).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56363 • CAS 24292-52-2 • EC 246-128-2. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 2-Propen-1-one,1-[4-[[6-O-(6-deoxy-alfa-L-mannopyranosyl)-beta-D-glucopyranosyl]oxy]-2-hydroxy-6-methoxyphenyl]-3-(3-hydroxy-4-methoxyphenyl)-, (E)-.",
    "56363",
    "",
    [
      "CAS 24292-52-2"
    ]
  ],
  [
    "ing-cosing-56371",
    "hexamethylindanopyran",
    "Hexamethylindanopyran",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (1,3,4,6,7,8-Hexahydro-4,6,6,7,8,8-hexamethylindeno(5,6-c)pyran; 1,3,4,6,7,8-Hexahydro-4,6,6,7,8,8-hexamethyl-cyclopenta-gamma-2-benzopyran;).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #56371 • CAS 1222-05-5 • EC 214-946-9. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: 1,3,4,6,7,8-Hexahydro-4,6,6,7,8,8-hexamethylindeno(5,6-c)pyran; 1,3,4,6,7,8-Hexahydro-4,6,6,7,8,8-hexamethyl-cyclopenta-gamma-2-benzopyran; abbalide; .",
    "56371",
    "",
    [
      "CAS 1222-05-5"
    ]
  ],
  [
    "ing-cosing-82975",
    "hippophae-rhamnoides-fruit-oil",
    "Hippophae Rhamnoides Fruit Oil",
    "Thành phần điều hòa da (CosIng)",
    "Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Protecting. (Hippophae Rhamnoides Fruit Oil is the oil expressed from the fruit of the Sea Buckthorn, Hippophae rhamnoides L., Elaeagnaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82975 • CAS 225234-03-7 • EC -. Chức năng công bố: Skin Protecting. Mô tả kỹ thuật: Hippophae Rhamnoides Fruit Oil is the oil expressed from the fruit of the Sea Buckthorn, Hippophae rhamnoides L., Elaeagnaceae.",
    "82975",
    "",
    [
      "CAS 225234-03-7"
    ]
  ],
  [
    "ing-cosing-92416",
    "honey",
    "Honey",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Flavouring, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Flavouring, Humectant. (Mel (EU)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #92416 • CAS 8028-66-8. Chức năng công bố: Flavouring, Humectant. Mô tả kỹ thuật: Mel (EU).",
    "92416",
    "",
    [
      "CAS 8028-66-8"
    ]
  ],
  [
    "ing-cosing-34330",
    "hydrogenated-castor-oil",
    "Hydrogenated Castor Oil",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Castor oil, hydrogenated).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #34330 • CAS 8001-78-3 • EC 232-292-2. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Castor oil, hydrogenated.",
    "34330",
    "",
    [
      "CAS 8001-78-3"
    ]
  ],
  [
    "ing-cosing-34338",
    "hydrogenated-coco-glycerides",
    "Hydrogenated Coco-glycerides",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Glycerides, coco mono-, di- and tri-, hydrogenated).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34338 • CAS 91744-42-2 • EC 294-604-3. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Glycerides, coco mono-, di- and tri-, hydrogenated.",
    "34338",
    "",
    [
      "CAS 91744-42-2"
    ]
  ],
  [
    "ing-cosing-56639",
    "hydrogenated-ethylhexyl-olivate",
    "Hydrogenated Ethylhexyl Olivate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Hydrogenated Ethylhexyl Olivate is a misture of esters produced by the reaction of ethylhexanol and Hydrogenated Olive Oil).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56639. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Hydrogenated Ethylhexyl Olivate is a misture of esters produced by the reaction of ethylhexanol and Hydrogenated Olive Oil.",
    "56639",
    "",
    []
  ],
  [
    "ing-cosing-76610",
    "hydrogenated-jojoba-oil",
    "Hydrogenated Jojoba Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Abrasive, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Skin Conditioning. (Jojoba, ext., hydrogenated).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76610 • CAS 92457-12-0 / 61789-91-1 • EC 296-292-4 / -. Chức năng công bố: Abrasive, Skin Conditioning. Mô tả kỹ thuật: Jojoba, ext., hydrogenated.",
    "76610",
    "",
    [
      "CAS 92457-12-0 / 61789-91-1"
    ]
  ],
  [
    "ing-cosing-34366",
    "hydrogenated-olive-oil-unsaponifiables",
    "Hydrogenated Olive Oil Unsaponifiables",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Olive oil, unsaponifiable fraction, hydrogenated).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34366. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Olive oil, unsaponifiable fraction, hydrogenated.",
    "34366",
    "",
    []
  ],
  [
    "ing-cosing-34371",
    "hydrogenated-palm-glycerides-citrate",
    "Hydrogenated Palm Glycerides Citrate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Glycerides, palm-oil mono-, di-, and tri- hydrogenated, citrates).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34371 • CAS 91744-68-2 • EC 294-633-1. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Glycerides, palm-oil mono-, di-, and tri- hydrogenated, citrates.",
    "34371",
    "",
    [
      "CAS 91744-68-2"
    ]
  ],
  [
    "ing-cosing-56659",
    "hydrogenated-phosphatidylcholine",
    "Hydrogenated Phosphatidylcholine",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning, Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Surfactant - Emulsifying. (Phosphatidylcholines, soya, hydrogenated).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56659 • CAS 97281-48-6 • EC 306-549-5. Chức năng công bố: Skin Conditioning, Surfactant - Emulsifying. Mô tả kỹ thuật: Phosphatidylcholines, soya, hydrogenated.",
    "56659",
    "",
    [
      "CAS 97281-48-6"
    ]
  ],
  [
    "ing-cosing-76642",
    "hydrogenated-polydecene",
    "Hydrogenated Polydecene",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Hair Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Hair Conditioning. (1-Decene, homopolymer, hydrogenated).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #76642 • CAS 68037-01-4 • EC 500-183-1. Chức năng công bố: Fragrance, Hair Conditioning. Mô tả kỹ thuật: 1-Decene, homopolymer, hydrogenated.",
    "76642",
    "",
    [
      "CAS 68037-01-4"
    ]
  ],
  [
    "ing-cosing-76643",
    "hydrogenated-polyisobutene",
    "Hydrogenated Polyisobutene",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Propene, 2-methyl-, homopolymer).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76643 • CAS 40921-86-6 / 61693-08-1. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Propene, 2-methyl-, homopolymer.",
    "76643",
    "",
    [
      "CAS 40921-86-6 / 61693-08-1"
    ]
  ],
  [
    "ing-cosing-34381",
    "hydrogenated-rapeseed-oil",
    "Hydrogenated Rapeseed Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Rape oil, hydrogenated).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34381 • CAS 84681-71-0 • EC 283-532-8. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Rape oil, hydrogenated.",
    "34381",
    "",
    [
      "CAS 84681-71-0"
    ]
  ],
  [
    "ing-cosing-76651",
    "hydrogenated-starch-hydrolysate",
    "Hydrogenated Starch Hydrolysate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Maize starch, hydrolyzed, hydrogenated).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76651 • CAS 68425-17-2 • EC 270-337-8. Chức năng công bố: Humectant. Mô tả kỹ thuật: Maize starch, hydrolyzed, hydrogenated.",
    "76651",
    "",
    [
      "CAS 68425-17-2"
    ]
  ],
  [
    "ing-cosing-34414",
    "hydrogenated-vegetable-oil",
    "Hydrogenated Vegetable Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Oils, vegetable, hydrogenated).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34414 • CAS 68334-28-1 • EC 269-820-6. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Oils, vegetable, hydrogenated.",
    "34414",
    "",
    [
      "CAS 68334-28-1"
    ]
  ],
  [
    "ing-cosing-84796",
    "hydrolyzed-ceratonia-siliqua-seed-extract",
    "Hydrolyzed Ceratonia Siliqua Seed Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84796 • CAS 84961-45-5 • EC 284-634-5. Chức năng công bố: Skin Conditioning.",
    "84796",
    "",
    [
      "CAS 84961-45-5"
    ]
  ],
  [
    "ing-cosing-76595",
    "hydrolyzed-glycosaminoglycans",
    "Hydrolyzed Glycosaminoglycans",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Hair Conditioning, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Humectant. (Glycosaminoglycans, hydrolyzed).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76595 • CAS 156715-51-4. Chức năng công bố: Hair Conditioning, Humectant. Mô tả kỹ thuật: Glycosaminoglycans, hydrolyzed.",
    "76595",
    "",
    [
      "CAS 156715-51-4"
    ]
  ],
  [
    "ing-cosing-56623",
    "hydrolyzed-jojoba-esters",
    "Hydrolyzed Jojoba Esters",
    "Chất tạo màng bảo vệ bề mặt (CosIng)",
    "Film Forming, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Hair Conditioning. (Hydrolyzed Jojoba Esters is the hydrolysate of Jojoba Esters derived by acid, enzyme or other method of hydrolysis).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56623. Chức năng công bố: Film Forming, Hair Conditioning. Mô tả kỹ thuật: Hydrolyzed Jojoba Esters is the hydrolysate of Jojoba Esters derived by acid, enzyme or other method of hydrolysis.",
    "56623",
    "",
    []
  ],
  [
    "ing-cosing-56569",
    "hydrolyzed-opuntia-ficus-indica-flower-extract",
    "Hydrolyzed Opuntia Ficus-indica Flower Extract",
    "Khoáng chất thấm dầu / Tạo ráo (CosIng)",
    "Abrasive, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Skin Protecting. (Hydrolyzed Opuntia Ficus-Indica Flower Extract is the hydrolysate of an extract of the flowers of Opuntia ficus-indica, Cactaceae derived by).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56569 • CAS 90082-21-6 • EC 290-109-1. Chức năng công bố: Abrasive, Skin Protecting. Mô tả kỹ thuật: Hydrolyzed Opuntia Ficus-Indica Flower Extract is the hydrolysate of an extract of the flowers of Opuntia ficus-indica, Cactaceae derived by acid, enz.",
    "56569",
    "",
    [
      "CAS 90082-21-6"
    ]
  ],
  [
    "ing-cosing-87175",
    "hydrolyzed-sodium-hyaluronate",
    "Hydrolyzed Sodium Hyaluronate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Hydrolyzed Sodium Hyaluronate is the hydrolysate of Sodium Hyaluronate derived by acid, enzyme or other method of hydrolysis).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87175 • CAS - • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Hydrolyzed Sodium Hyaluronate is the hydrolysate of Sodium Hyaluronate derived by acid, enzyme or other method of hydrolysis.",
    "87175",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-76584",
    "hydrolyzed-soy-protein",
    "Hydrolyzed Soy Protein",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antistatic, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (Protein hydrolyzates, soya. Substance obtained by acidic, alkaline, or enzymatic hydrolysis of soya composed primarily of amino acids, pepti).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76584 • CAS 68607-88-5 • EC 271-770-5. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: Protein hydrolyzates, soya. Substance obtained by acidic, alkaline, or enzymatic hydrolysis of soya composed primarily of amino acids, peptides, and p.",
    "76584",
    "",
    [
      "CAS 68607-88-5"
    ]
  ],
  [
    "ing-cosing-90948",
    "hydroxyacetophenone",
    "Hydroxyacetophenone",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Ethanone, 1-(4-hydroxyphenyl)-,p-Hydroxyacetophenone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #90948 • CAS 99-93-4 • EC 202-802-8. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Ethanone, 1-(4-hydroxyphenyl)-,p-Hydroxyacetophenone.",
    "90948",
    "",
    [
      "CAS 99-93-4"
    ]
  ],
  [
    "ing-cosing-34491",
    "hydroxycitronellal",
    "Hydroxycitronellal",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Perfuming. (7-Hydroxycitronellal).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/72 (EC 1223/2009).",
    "EU CosIng Ref #34491 • CAS 107-75-5 • EC 203-518-7 • Annex III/72. Chức năng công bố: Perfuming. Mô tả kỹ thuật: 7-Hydroxycitronellal.",
    "34491",
    "III/72",
    [
      "CAS 107-75-5"
    ]
  ],
  [
    "ing-cosing-56798",
    "hydroxyethyl-acrylate-sodium-acryloyldimethyl-taurate-copolymer",
    "Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Emulsion Stabilising, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Viscosity Controlling. (Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer is a copolymer of sodium hydroxyethyl acrylate and acryloyldimethyl taurate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56798 • CAS 111286-86-3. Chức năng công bố: Emulsion Stabilising, Viscosity Controlling. Mô tả kỹ thuật: Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer is a copolymer of sodium hydroxyethyl acrylate and acryloyldimethyl taurate monomers.",
    "56798",
    "",
    [
      "CAS 111286-86-3"
    ]
  ],
  [
    "ing-cosing-56812",
    "hydroxyethylpiperazine-ethane-sulfonic-acid",
    "Hydroxyethylpiperazine Ethane Sulfonic Acid",
    "Chất điều chỉnh & đệm pH (CosIng)",
    "Buffering",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Buffering. (4-(2-Hydroxyethyl)-1-piperazineethanesulfonic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56812 • CAS 7365-45-9 • EC 230-907-9. Chức năng công bố: Buffering. Mô tả kỹ thuật: 4-(2-Hydroxyethyl)-1-piperazineethanesulfonic acid.",
    "56812",
    "",
    [
      "CAS 7365-45-9"
    ]
  ],
  [
    "ing-cosing-41531",
    "hydroxyisohexyl-3-cyclohexene-carboxaldehyde",
    "Hydroxyisohexyl 3-Cyclohexene Carboxaldehyde",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Fragrance, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (3-Cyclohexene-1-Carboxaldehyde, 4-(4-Hydroxy-4-Methylpentyl)-; 3-(4-Hydroxy-4-methylpentyl)cyclohex-3-enecarbaldehyde).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/1380 From 23 August 2019 cosmetic products containing that substance shall not be placed on the Union market. From 23 August 2021 cosmetic products containing that substance shall not be made available on the Union market.’; (EC 1223/2009).",
    "EU CosIng Ref #41531 • CAS 31906-04-4 / 51414-25-6 • EC 250-863-4 / 257-187-9 • Annex II/1380 From 23 August 2019 cosmetic products containing that substance shall not be placed on the Union market. From 23 August 2021 cosmetic products containing that substance shall not be made available on the Union market.’;. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: 3-Cyclohexene-1-Carboxaldehyde, 4-(4-Hydroxy-4-Methylpentyl)-; 3-(4-Hydroxy-4-methylpentyl)cyclohex-3-enecarbaldehyde.",
    "41531",
    "II/1380 From 23 August 2019 cosmetic products containing that substance shall not be placed on the Union market. From 23 August 2021 cosmetic products containing that substance shall not be made available on the Union market.’;",
    [
      "CAS 31906-04-4 / 51414-25-6"
    ]
  ],
  [
    "ing-cosing-56819",
    "hydroxypalmitoyl-sphinganine",
    "Hydroxypalmitoyl Sphinganine",
    "Thành phần điều hòa da (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (1,3-Dihydroxy-2-amino-[(N-(2-hydroxy)-hexanedecanoyl]-octadecane).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56819. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: 1,3-Dihydroxy-2-amino-[(N-(2-hydroxy)-hexanedecanoyl]-octadecane.",
    "56819",
    "",
    []
  ],
  [
    "ing-cosing-83238",
    "hydroxypinacolone-retinoate",
    "Hydroxypinacolone Retinoate",
    "Dẫn xuất Vitamin A / Retinoid",
    "Skin Conditioning",
    "retinoid",
    "high",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning.",
    "Nhóm hoạt chất mạnh / dễ gây châm chích hoặc khô căng nếu dùng nồng độ cao trên nền da yếu.",
    "EU CosIng Ref #83238 • CAS - • EC -. Chức năng công bố: Skin Conditioning.",
    "83238",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-34534",
    "hydroxypropyl-cyclodextrin",
    "Hydroxypropyl Cyclodextrin",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Skin Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (.beta.-Cyclodextrin, 2-hydroxypropyl ethers).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #34534 • CAS 128446-33-3 / 128446-35-5 • EC - / -. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: .beta.-Cyclodextrin, 2-hydroxypropyl ethers.",
    "34534",
    "",
    [
      "CAS 128446-33-3 / 128446-35-5"
    ]
  ],
  [
    "ing-cosing-34537",
    "hydroxypropyl-methylcellulose",
    "Hydroxypropyl Methylcellulose",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Antistatic, Binding",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antistatic, Binding. (Cellulose, 2-hydroxypropyl methyl ether).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #34537 • CAS 9004-65-3 • EC -. Chức năng công bố: Antistatic, Binding. Mô tả kỹ thuật: Cellulose, 2-hydroxypropyl methyl ether.",
    "34537",
    "",
    [
      "CAS 9004-65-3"
    ]
  ],
  [
    "ing-cosing-76871",
    "hydroxypropyl-starch-phosphate",
    "Hydroxypropyl Starch Phosphate",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Bulking, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bulking, Viscosity Controlling. (Starch, hydrogen phosphate, 2-hydroxypropyl ether).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76871 • CAS 53124-00-8 / 39346-84-4 / 113894-92-1. Chức năng công bố: Bulking, Viscosity Controlling. Mô tả kỹ thuật: Starch, hydrogen phosphate, 2-hydroxypropyl ether.",
    "76871",
    "",
    []
  ],
  [
    "ing-cosing-56835",
    "hydroxypropyl-tetrahydropyrantriol",
    "Hydroxypropyl Tetrahydropyrantriol",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (L-Gluco-Octitol, 1,5-Anhydro-6,8-dideoxy-, (7xi)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56835 • CAS 439685-79-7. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: L-Gluco-Octitol, 1,5-Anhydro-6,8-dideoxy-, (7xi)-.",
    "56835",
    "",
    [
      "CAS 439685-79-7"
    ]
  ],
  [
    "ing-cosing-56838",
    "hydroxypropyltrimonium-hyaluronate",
    "Hydroxypropyltrimonium Hyaluronate",
    "Chất tạo màng bảo vệ bề mặt (CosIng)",
    "Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming. (Hyaluronic acid, 2-hydroxy-3-(N,N,N-trimethylammonio)propyl chloride derivatives).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56838 • CAS - • EC -. Chức năng công bố: Film Forming. Mô tả kỹ thuật: Hyaluronic acid, 2-hydroxy-3-(N,N,N-trimethylammonio)propyl chloride derivatives.",
    "56838",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-56709",
    "imperata-cylindrica-root-extract",
    "Imperata Cylindrica Root Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Imperata Cylindrica Root Extract is an extract of the roots of the Imperata, Imperata cylindrica (L.), Poacea).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56709. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Imperata Cylindrica Root Extract is an extract of the roots of the Imperata, Imperata cylindrica (L.), Poacea.",
    "56709",
    "",
    []
  ],
  [
    "ing-cosing-34573",
    "inositol",
    "Inositol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Antistatic, Hair Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (cis-1,2,3,5-trans-4,6-Cyclohexanehexol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34573 • CAS 87-89-8 • EC 201-781-2. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: cis-1,2,3,5-trans-4,6-Cyclohexanehexol.",
    "34573",
    "",
    [
      "CAS 87-89-8"
    ]
  ],
  [
    "ing-cosing-56723",
    "inulin",
    "Inulin",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Fructosane).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56723 • CAS 9005-80-5 • EC 232-684-3. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Fructosane.",
    "56723",
    "",
    [
      "CAS 9005-80-5"
    ]
  ],
  [
    "ing-cosing-56724",
    "inulin-lauryl-carbamate",
    "Inulin Lauryl Carbamate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Emulsion Stabilising, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Surfactant - Cleansing. (Inulin Lauryl Carbamate is the product formed by the reaction of lauryl isocyanate and Inulin).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #56724 • CAS 478483-27-1. Chức năng công bố: Emulsion Stabilising, Surfactant - Cleansing. Mô tả kỹ thuật: Inulin Lauryl Carbamate is the product formed by the reaction of lauryl isocyanate and Inulin.",
    "56724",
    "",
    [
      "CAS 478483-27-1"
    ]
  ],
  [
    "ing-cosing-34582",
    "iodopropynyl-butylcarbamate",
    "Iodopropynyl Butylcarbamate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (3-Iodo-2-propynyl butylcarbamate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/56 của EU CosIng.",
    "EU CosIng Ref #34582 • CAS 55406-53-6 • EC 259-627-5 • Annex V/56. Chức năng công bố: Preservative. Mô tả kỹ thuật: 3-Iodo-2-propynyl butylcarbamate.",
    "34582",
    "V/56",
    [
      "CAS 55406-53-6"
    ]
  ],
  [
    "ing-cosing-34597",
    "isoamyl-laurate",
    "Isoamyl Laurate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Isopentyl laurate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34597 • CAS 6309-51-9 • EC 228-626-1. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Isopentyl laurate.",
    "34597",
    "",
    [
      "CAS 6309-51-9"
    ]
  ],
  [
    "ing-cosing-34598",
    "isoamyl-p-methoxycinnamate",
    "Isoamyl P-methoxycinnamate",
    "Màng lọc chống nắng UV (CosIng)",
    "Light Stabilizer, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Uv Absorber. (Isopentyl p-methoxycinnamate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục VI/14 của EU CosIng.",
    "EU CosIng Ref #34598 • CAS 71617-10-2 • EC 275-702-5 • Annex VI/14. Chức năng công bố: Light Stabilizer, Uv Absorber. Mô tả kỹ thuật: Isopentyl p-methoxycinnamate.",
    "34598",
    "VI/14",
    [
      "amiloxate",
      "CAS 71617-10-2"
    ]
  ],
  [
    "ing-cosing-76816",
    "isobutane",
    "Isobutane",
    "Thành phần điều hòa da (CosIng)",
    "Propellant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Propellant. (Isobutane, less than 0.1% w/w butadiene).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76816 • CAS 75-28-5 • EC 200-857-2. Chức năng công bố: Propellant. Mô tả kỹ thuật: Isobutane, less than 0.1% w/w butadiene.",
    "76816",
    "",
    [
      "CAS 75-28-5"
    ]
  ],
  [
    "ing-cosing-92024",
    "isobutylamido-thiazolyl-resorcinol",
    "Isobutylamido Thiazolyl Resorcinol",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Bleaching",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Bleaching. (Propanamide, N-[4-(2,4-dihydroxyphenyl)-2-thiazolyl]-2-methyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #92024 • CAS 1428450-95-6 • EC -. Chức năng công bố: Antioxidant, Bleaching. Mô tả kỹ thuật: Propanamide, N-[4-(2,4-dihydroxyphenyl)-2-thiazolyl]-2-methyl-.",
    "92024",
    "",
    [
      "CAS 1428450-95-6"
    ]
  ],
  [
    "ing-cosing-34629",
    "isocetyl-stearate",
    "Isocetyl Stearate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Isohexadecyl stearate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34629 • CAS 25339-09-7 • EC 246-868-6. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Isohexadecyl stearate.",
    "34629",
    "",
    [
      "CAS 25339-09-7"
    ]
  ],
  [
    "ing-cosing-34630",
    "isocetyl-stearoyl-stearate",
    "Isocetyl Stearoyl Stearate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Isohexadecyl 12-[(1-oxooctadecyl)oxy]octadecanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34630 • CAS 97338-28-8 • EC 306-621-6. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Isohexadecyl 12-[(1-oxooctadecyl)oxy]octadecanoate.",
    "34630",
    "",
    [
      "CAS 97338-28-8"
    ]
  ],
  [
    "ing-cosing-34642",
    "isodecyl-neopentanoate",
    "Isodecyl Neopentanoate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Propanoic acid, 2,2-dimethyl-, isodecyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34642 • CAS 60209-82-7 • EC 262-108-6. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Propanoic acid, 2,2-dimethyl-, isodecyl ester.",
    "34642",
    "",
    [
      "CAS 60209-82-7"
    ]
  ],
  [
    "ing-cosing-34645",
    "isodecyl-salicylate",
    "Isodecyl Salicylate",
    "Thành phần điều hòa da (CosIng)",
    "Antistatic, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Skin Conditioning. (Isodecyl salicylate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34645 • CAS 85252-25-1 • EC 286-542-0. Chức năng công bố: Antistatic, Skin Conditioning. Mô tả kỹ thuật: Isodecyl salicylate.",
    "34645",
    "",
    [
      "CAS 85252-25-1"
    ]
  ],
  [
    "ing-cosing-34653",
    "isoeugenol",
    "Isoeugenol",
    "Hương liệu / Tạo mùi (CosIng) [Cấm EU Annex II]",
    "Flavouring, Perfuming",
    "fragrance",
    "high",
    0,
    "Công dụng theo EU CosIng: Flavouring, Perfuming. (Phenol, 2-methoxy-4-(1-propenyl)-).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/73 (EC 1223/2009).",
    "EU CosIng Ref #34653 • CAS 97-54-1 • EC 202-590-7 • Annex III/73. Chức năng công bố: Flavouring, Perfuming. Mô tả kỹ thuật: Phenol, 2-methoxy-4-(1-propenyl)-.",
    "34653",
    "III/73",
    [
      "CAS 97-54-1"
    ]
  ],
  [
    "ing-cosing-86407",
    "isoniacinamide",
    "Isoniacinamide",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "niacinamide",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86407 • CAS 1453-82-3 • EC 215-926-2. Chức năng công bố: Skin Conditioning.",
    "86407",
    "",
    [
      "CAS 1453-82-3"
    ]
  ],
  [
    "ing-cosing-76787",
    "isopentyldiol",
    "Isopentyldiol",
    "Dung môi hòa tan nền (CosIng)",
    "Solvent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Solvent. (3-Methylbutane-1,2-diol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76787 • CAS 50468-22-9 / 2568-33-4 • EC 256-597-5 / 459-270-7. Chức năng công bố: Solvent. Mô tả kỹ thuật: 3-Methylbutane-1,2-diol.",
    "76787",
    "",
    [
      "CAS 50468-22-9 / 2568-33-4"
    ]
  ],
  [
    "ing-cosing-34680",
    "isopropyl-alcohol",
    "Isopropyl Alcohol",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antifoaming, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antifoaming, Perfuming. (Propan-2-ol, isopropanol).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #34680 • CAS 67-63-0 • EC 200-661-7. Chức năng công bố: Antifoaming, Perfuming. Mô tả kỹ thuật: Propan-2-ol, isopropanol.",
    "34680",
    "",
    [
      "CAS 67-63-0"
    ]
  ],
  [
    "ing-cosing-34693",
    "isopropyl-isostearate",
    "Isopropyl Isostearate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Binding, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Skin Conditioning. (Isopropyl isodecanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34693 • CAS 31478-84-9 / 68171-33-5 • EC 250-651-1 / 269-023-3. Chức năng công bố: Binding, Skin Conditioning. Mô tả kỹ thuật: Isopropyl isodecanoate.",
    "34693",
    "",
    [
      "CAS 31478-84-9 / 68171-33-5"
    ]
  ],
  [
    "ing-cosing-57579",
    "isopropyl-lauroyl-sarcosinate",
    "Isopropyl Lauroyl Sarcosinate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Glycine, N-methyl-N-(1-oxododecyl)-, 1-methylethyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57579 • CAS 230309-38-3 • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Glycine, N-methyl-N-(1-oxododecyl)-, 1-methylethyl ester.",
    "57579",
    "",
    [
      "CAS 230309-38-3"
    ]
  ],
  [
    "ing-cosing-34708",
    "isopropyl-titanium-triisostearate",
    "Isopropyl Titanium Triisostearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning - Emollient, Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Surfactant - Emulsifying. (Tris(isooctadecanoato-O)(propan-2-olato)titanium).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34708 • CAS 61417-49-0 • EC 262-774-8. Chức năng công bố: Skin Conditioning - Emollient, Surfactant - Emulsifying. Mô tả kỹ thuật: Tris(isooctadecanoato-O)(propan-2-olato)titanium.",
    "34708",
    "",
    [
      "CAS 61417-49-0"
    ]
  ],
  [
    "ing-cosing-34715",
    "isoquercitrin",
    "Isoquercitrin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (2-(3,4-dihydroxyphenyl)-3-(.beta.-D-glucofuranosyloxy)-5,7-dihydroxy-4H-1-benzopyran-4-one).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34715 • CAS 21637-25-2 • EC 244-488-5. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 2-(3,4-dihydroxyphenyl)-3-(.beta.-D-glucofuranosyloxy)-5,7-dihydroxy-4H-1-benzopyran-4-one.",
    "34715",
    "",
    [
      "CAS 21637-25-2"
    ]
  ],
  [
    "ing-cosing-34765",
    "isostearyl-isostearate",
    "Isostearyl Isostearate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Binding, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Skin Conditioning. (Isooctadecyl isooctadecanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34765 • CAS 41669-30-1 • EC 255-485-3. Chức năng công bố: Binding, Skin Conditioning. Mô tả kỹ thuật: Isooctadecyl isooctadecanoate.",
    "34765",
    "",
    [
      "CAS 41669-30-1"
    ]
  ],
  [
    "ing-cosing-34778",
    "jojoba-esters",
    "Jojoba Esters",
    "Hoạt chất làm dịu da (CosIng)",
    "Moisturising, Skin Conditioning",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Moisturising, Skin Conditioning. (Jojoba Esters is a complex mixture of esters produced by the transesterification/interesterification of Simmondsia Chinensis (Jojoba) Oil (q).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34778. Chức năng công bố: Moisturising, Skin Conditioning. Mô tả kỹ thuật: Jojoba Esters is a complex mixture of esters produced by the transesterification/interesterification of Simmondsia Chinensis (Jojoba) Oil (q.v.), Hydr.",
    "34778",
    "",
    []
  ],
  [
    "ing-cosing-57751",
    "juniperus-mexicana-oil",
    "Juniperus Mexicana Oil",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (Juniperus Mexicana Oil is the volatile oil obtained from Juniperus mexicana, Cupressaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #57751 • CAS 68990-83-0 • EC -. Chức năng công bố: Fragrance. Mô tả kỹ thuật: Juniperus Mexicana Oil is the volatile oil obtained from Juniperus mexicana, Cupressaceae.",
    "57751",
    "",
    [
      "CAS 68990-83-0"
    ]
  ],
  [
    "ing-cosing-57843",
    "lactic-acid-glycolic-acid-copolymer",
    "Lactic Acid/Glycolic Acid Copolymer",
    "Acid tẩy tế bào chết AHA (CosIng)",
    "Skin Conditioning",
    "aha",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Lactid Acid/Glycolic Acid Copolymer is a copolymer of Lactic Acid and Glycolic Acid monomers).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #57843 • CAS - • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Lactid Acid/Glycolic Acid Copolymer is a copolymer of Lactic Acid and Glycolic Acid monomers.",
    "57843",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-84107",
    "lactobacillus",
    "Lactobacillus",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Lactobacillus is one or more species of the microorganism, Lactobacillus).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84107 • CAS - • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Lactobacillus is one or more species of the microorganism, Lactobacillus.",
    "84107",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-58017",
    "lactobacillus-soymilk-ferment-filtrate",
    "Lactobacillus/Soymilk Ferment Filtrate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Lactobacillus/Soymilk Ferment Filtrate is a filtrate of the product obtained by the fermentation of Soymilk by the microorganism Lactobacill).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58017 • CAS - • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Lactobacillus/Soymilk Ferment Filtrate is a filtrate of the product obtained by the fermentation of Soymilk by the microorganism Lactobacillus.",
    "58017",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-78339",
    "laminaria-japonica-extract",
    "Laminaria Japonica Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Protecting. (Laminaria Japonica Extract is an extract of the Japan Kelp/Seaweed, Laminaria japonica, Laminariaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78339 • CAS 223751-72-2 / 92128-82-0. Chức năng công bố: Skin Protecting. Mô tả kỹ thuật: Laminaria Japonica Extract is an extract of the Japan Kelp/Seaweed, Laminaria japonica, Laminariaceae.",
    "78339",
    "",
    [
      "CAS 223751-72-2 / 92128-82-0"
    ]
  ],
  [
    "ing-cosing-78357",
    "lanolin-alcohol",
    "Lanolin Alcohol",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Antistatic, Binding",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Binding. (Alcohols, lanolin. A complex combination of organic alcohols obtained by the hydrolysis of lanolin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78357 • CAS 8027-33-6 • EC 232-430-1. Chức năng công bố: Antistatic, Binding. Mô tả kỹ thuật: Alcohols, lanolin. A complex combination of organic alcohols obtained by the hydrolysis of lanolin.",
    "78357",
    "",
    [
      "CAS 8027-33-6"
    ]
  ],
  [
    "ing-cosing-76929",
    "laureth-10",
    "Laureth-10",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl), .alpha.-dodecyl-.omega.-hydroxy-; Dodecan-1-ol, ethoxylated).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #76929 • CAS 9002-92-0 / 6540-99-4 / 68002-97-1 • EC 500-002-6 / - / 500-182-6. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-dodecyl-.omega.-hydroxy-; Dodecan-1-ol, ethoxylated.",
    "76929",
    "",
    [
      "CAS 9002-92-0 / 6540-99-4 / 68002-97-1"
    ]
  ],
  [
    "ing-cosing-76954",
    "laureth-4-carboxylic-acid",
    "Laureth-4 Carboxylic Acid",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing. (Poly(oxy-1,2-ethanediyl),.alpha.-carboxymethyl-.omega.-dodecyloxy-, (3 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #76954 • CAS 27306-90-7. Chức năng công bố: Surfactant - Cleansing. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl),.alpha.-carboxymethyl-.omega.-dodecyloxy-, (3 mol EO average molar ratio).",
    "76954",
    "",
    [
      "CAS 27306-90-7"
    ]
  ],
  [
    "ing-cosing-34924",
    "laureth-7",
    "Laureth-7",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (3,6,9,12,15,18,21-Heptaoxatritriacontanol).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #34924 • CAS 3055-97-8 / 68439-50-9 / 9002-92-0 • EC 221-283-9 / 500-213-3 / 500-002-6. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: 3,6,9,12,15,18,21-Heptaoxatritriacontanol.",
    "34924",
    "",
    [
      "CAS 3055-97-8 / 68439-50-9 / 9002-92-0"
    ]
  ],
  [
    "ing-cosing-34940",
    "lauroyl-lysine",
    "Lauroyl Lysine",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (N6-(1-Oxododecyl)-L-lysine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34940 • CAS 52315-75-0 • EC 257-843-4. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: N6-(1-Oxododecyl)-L-lysine.",
    "34940",
    "",
    [
      "CAS 52315-75-0"
    ]
  ],
  [
    "ing-cosing-56958",
    "laurus-nobilis-leaf",
    "Laurus Nobilis Leaf",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (Laurus Nobilis Leaf is the plant material derived from dried, crushed leaves of the Laurel, Laurus nobilis L., Lauraceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #56958. Chức năng công bố: Fragrance. Mô tả kỹ thuật: Laurus Nobilis Leaf is the plant material derived from dried, crushed leaves of the Laurel, Laurus nobilis L., Lauraceae.",
    "56958",
    "",
    []
  ],
  [
    "ing-cosing-88041",
    "laurus-nobilis-leaf-stem-water",
    "Laurus Nobilis Leaf/Stem Water",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Laurus Nobilis Leaf/Stem Water is the aqueous solution of the steam distillates obtained form the leaves and stems of the Laurel, Laurus nob).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88041 • CAS 84603-73-6 • EC 283-272-5. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Laurus Nobilis Leaf/Stem Water is the aqueous solution of the steam distillates obtained form the leaves and stems of the Laurel, Laurus nobilis L., L.",
    "88041",
    "",
    [
      "CAS 84603-73-6"
    ]
  ],
  [
    "ing-cosing-34954",
    "lauryl-betaine",
    "Lauryl Betaine",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Antistatic, Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antistatic, Cleansing. ((Carboxylatomethyl)dodecyldimethylammonium).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #34954 • CAS 683-10-3 • EC 211-669-5. Chức năng công bố: Antistatic, Cleansing. Mô tả kỹ thuật: (Carboxylatomethyl)dodecyldimethylammonium.",
    "34954",
    "",
    [
      "CAS 683-10-3"
    ]
  ],
  [
    "ing-cosing-57048",
    "lauryl-peg-ppg-18-18-methicone",
    "Lauryl PEG/Ppg-18/18 Methicone",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Lauryl PEG/PPG-18/18 Methicone is an alkoxylated derivative of Lauryl Methicone containing an average of 18 moles of ethylene oxide and 18 m).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57048. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Lauryl PEG/PPG-18/18 Methicone is an alkoxylated derivative of Lauryl Methicone containing an average of 18 moles of ethylene oxide and 18 moles of pr.",
    "57048",
    "",
    []
  ],
  [
    "ing-cosing-34995",
    "lecithin",
    "Lecithin",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Antistatic, Skin Conditioning",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Skin Conditioning. (Lecithins. The complex combination of diglycerides of fatty acids linked to the choline ester of phosphoric acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #34995 • CAS 8002-43-5 / 8030-76-0 (soybean) • EC 232-307-2 / 310-129-7. Chức năng công bố: Antistatic, Skin Conditioning. Mô tả kỹ thuật: Lecithins. The complex combination of diglycerides of fatty acids linked to the choline ester of phosphoric acid.",
    "34995",
    "",
    [
      "CAS 8002-43-5 / 8030-76-0 (soybean)"
    ]
  ],
  [
    "ing-cosing-57159",
    "lens-esculenta-fruit-extract",
    "Lens Esculenta Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Lens Esculenta Fruit Extract is an extract of the fruit of the Lentil, Lens esculenta, Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57159 • CAS 90063-40-4 • EC 289-998-9. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Lens Esculenta Fruit Extract is an extract of the fruit of the Lentil, Lens esculenta, Fabaceae.",
    "57159",
    "",
    [
      "CAS 90063-40-4"
    ]
  ],
  [
    "ing-cosing-84058",
    "lepidium-sativum-sprout-extract",
    "Lepidium Sativum Sprout Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Lepidium Sativum Sprout Extract is the extract of the sprout of Lepidium sativum L., Brassicaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84058 • CAS 90063-43-7 • EC 290-001-4. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Lepidium Sativum Sprout Extract is the extract of the sprout of Lepidium sativum L., Brassicaceae.",
    "84058",
    "",
    [
      "CAS 90063-43-7"
    ]
  ],
  [
    "ing-cosing-35003",
    "leucine",
    "Leucine",
    "Thành phần điều hòa da (CosIng)",
    "Antistatic, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (L-Leucine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35003 • CAS 61-90-5 • EC 200-522-0. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: L-Leucine.",
    "35003",
    "",
    [
      "CAS 61-90-5"
    ]
  ],
  [
    "ing-cosing-35012",
    "limnanthes-alba-seed-oil",
    "Limnanthes Alba Seed Oil",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Limnanthes Alba (Meadowfoam) Seed Oil is the oil extracted from the seeds of the meadowfoam plant, Limnanthes alba, Limnanthaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35012 • CAS 153065-40-8 • EC 310-127-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Limnanthes Alba (Meadowfoam) Seed Oil is the oil extracted from the seeds of the meadowfoam plant, Limnanthes alba, Limnanthaceae..",
    "35012",
    "",
    [
      "CAS 153065-40-8"
    ]
  ],
  [
    "ing-cosing-77311",
    "linalyl-acetate",
    "Linalyl Acetate",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (3,7-Dimethyl octa-1,6-diene-3-yl acetate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #77311 • CAS 115-95-7 • EC 204-116-4. Chức năng công bố: Fragrance. Mô tả kỹ thuật: 3,7-Dimethyl octa-1,6-diene-3-yl acetate.",
    "77311",
    "",
    [
      "CAS 115-95-7"
    ]
  ],
  [
    "ing-cosing-35040",
    "lithium-magnesium-sodium-silicate",
    "Lithium Magnesium Sodium Silicate",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Absorbent, Bulking",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent, Bulking. (Silicic acid, lithium magnesium sodium salt).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35040 • CAS 53320-86-8 • EC 258-476-2. Chức năng công bố: Absorbent, Bulking. Mô tả kỹ thuật: Silicic acid, lithium magnesium sodium salt.",
    "35040",
    "",
    [
      "CAS 53320-86-8"
    ]
  ],
  [
    "ing-cosing-35073",
    "lysolecithin",
    "Lysolecithin",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Lecithins, hydrolyzed).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35073 • CAS 85711-58-6 • EC 288-318-8. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Lecithins, hydrolyzed.",
    "35073",
    "",
    [
      "CAS 85711-58-6"
    ]
  ],
  [
    "ing-cosing-77513",
    "macadamia-ternifolia-seed-oil",
    "Macadamia Ternifolia Seed Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (Macadamia Ternifolia Seed Oil is the fixed oil obtained from the nuts of the Bushnut, Macadamia ternifolia, Proteaceae. It consists primaril).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #77513 • CAS 128497-20-1 / 129811-19-4 • EC - / -. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: Macadamia Ternifolia Seed Oil is the fixed oil obtained from the nuts of the Bushnut, Macadamia ternifolia, Proteaceae. It consists primarily of the g.",
    "77513",
    "",
    [
      "CAS 128497-20-1 / 129811-19-4"
    ]
  ],
  [
    "ing-cosing-35080",
    "magnesium-aluminum-silicate",
    "Magnesium Aluminum Silicate",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Absorbent, Anticaking",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent, Anticaking. (Silicic acid, aluminum magnesium salt).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35080 • CAS 1327-43-1 • EC 215-478-8. Chức năng công bố: Absorbent, Anticaking. Mô tả kỹ thuật: Silicic acid, aluminum magnesium salt.",
    "35080",
    "",
    [
      "CAS 1327-43-1"
    ]
  ],
  [
    "ing-cosing-77615",
    "magnesium-aspartate",
    "Magnesium Aspartate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Magnesium dihydrogen di-L-aspartate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #77615 • CAS 2068-80-6 / 18962-61-3 • EC 218-191-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Magnesium dihydrogen di-L-aspartate.",
    "77615",
    "",
    [
      "CAS 2068-80-6 / 18962-61-3"
    ]
  ],
  [
    "ing-cosing-35120",
    "magnesium-stearate",
    "Magnesium Stearate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Anticaking, Bulking",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Anticaking, Bulking. (Magnesium distearate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục IV/150 của EU CosIng.",
    "EU CosIng Ref #35120 • CAS 557-04-0 • EC 209-150-3 • Annex IV/150. Chức năng công bố: Anticaking, Bulking. Mô tả kỹ thuật: Magnesium distearate.",
    "35120",
    "IV/150",
    [
      "CAS 557-04-0"
    ]
  ],
  [
    "ing-cosing-35121",
    "magnesium-sulfate",
    "Magnesium Sulfate",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Bulking, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bulking, Viscosity Controlling. (Magnesium sulphate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35121 • CAS 7487-88-9; 10034-99-8 (heptahydrate) ; 18939-43-0 • EC 231-298-2. Chức năng công bố: Bulking, Viscosity Controlling. Mô tả kỹ thuật: Magnesium sulphate.",
    "35121",
    "",
    []
  ],
  [
    "ing-cosing-57601",
    "malachite-extract",
    "Malachite Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Malachite Extract is an extract of Malachite obtained by grinding the stone, subsequent solubilization by hydrochloric acid and neutralizati).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57601. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Malachite Extract is an extract of Malachite obtained by grinding the stone, subsequent solubilization by hydrochloric acid and neutralization by sodi.",
    "57601",
    "",
    []
  ],
  [
    "ing-cosing-100337",
    "maleated-soybean-oil-glyceryl-octyldodecanol-esters",
    "Maleated Soybean Oil Glyceryl/Octyldodecanol Esters",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Solubilizing",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Solubilizing. (Maleated Soybean Oil Glyceryl/Octyldodecanol Esters is the complex mixture of esters formed by the transesterification of Maleated Soybean O).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #100337. Chức năng công bố: Surfactant - Solubilizing. Mô tả kỹ thuật: Maleated Soybean Oil Glyceryl/Octyldodecanol Esters is the complex mixture of esters formed by the transesterification of Maleated Soybean Oil with Gl.",
    "100337",
    "",
    []
  ],
  [
    "ing-cosing-35142",
    "maltodextrin",
    "Maltodextrin",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Absorbent, Binding",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent, Binding. (Maltodextrin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35142 • CAS 9050-36-6 • EC 232-940-4. Chức năng công bố: Absorbent, Binding. Mô tả kỹ thuật: Maltodextrin.",
    "35142",
    "",
    [
      "CAS 9050-36-6"
    ]
  ],
  [
    "ing-cosing-35143",
    "maltose",
    "Maltose",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Moisturising",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Moisturising. (D-Glucose, 4-O-.alpha.-D-glucopyranosyl-).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #35143 • CAS 69-79-4 • EC 200-716-5. Chức năng công bố: Fragrance, Moisturising. Mô tả kỹ thuật: D-Glucose, 4-O-.alpha.-D-glucopyranosyl-.",
    "35143",
    "",
    [
      "CAS 69-79-4"
    ]
  ],
  [
    "ing-cosing-35157",
    "manganese-gluconate",
    "Manganese Gluconate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Bis(D-gluconato-O1,O2)manganese).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35157 • CAS 6485-39-8 • EC 229-350-4. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Bis(D-gluconato-O1,O2)manganese.",
    "35157",
    "",
    [
      "CAS 6485-39-8"
    ]
  ],
  [
    "ing-cosing-57696",
    "mangifera-indica-seed-butter",
    "Mangifera Indica Seed Butter",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Mangifera Indica Seed Butter is the fat obtained from the seeds of the Mango, Mangifera indica L., Anacardiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57696 • CAS 90063-86-8 • EC 290-045-4. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Mangifera Indica Seed Butter is the fat obtained from the seeds of the Mango, Mangifera indica L., Anacardiaceae.",
    "57696",
    "",
    [
      "CAS 90063-86-8"
    ]
  ],
  [
    "ing-cosing-35167",
    "mannitol",
    "Mannitol",
    "Hương liệu / Tạo mùi (CosIng)",
    "Binding, Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Binding, Fragrance. (D-Mannitol).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #35167 • CAS 69-65-8 • EC 200-711-8. Chức năng công bố: Binding, Fragrance. Mô tả kỹ thuật: D-Mannitol.",
    "35167",
    "",
    [
      "CAS 69-65-8"
    ]
  ],
  [
    "ing-cosing-57702",
    "mannose",
    "Mannose",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (D-mannose).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57702 • CAS 3458-28-4 • EC 222-392-4. Chức năng công bố: Humectant. Mô tả kỹ thuật: D-mannose.",
    "57702",
    "",
    [
      "CAS 3458-28-4"
    ]
  ],
  [
    "ing-cosing-57847",
    "melia-azadirachta-flower-extract",
    "Melia Azadirachta Flower Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Melia Azadirachta Flower Extract is an extract of the flowers of the Neem Tree, Melia Azadirachta L., Meliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57847 • CAS 90063-92-6 • EC 290-052-2. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Melia Azadirachta Flower Extract is an extract of the flowers of the Neem Tree, Melia Azadirachta L., Meliaceae.",
    "57847",
    "",
    [
      "CAS 90063-92-6"
    ]
  ],
  [
    "ing-cosing-78090",
    "melia-azadirachta-leaf-extract",
    "Melia Azadirachta Leaf Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Melia Azadirachta Leaf Extract is an extract of the leaves of the Neem Tree, Melia azadirachta L., Meliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78090 • CAS 84696-25-3 / 90063-92-6 • EC 283-644-7 / 290-052-2. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Melia Azadirachta Leaf Extract is an extract of the leaves of the Neem Tree, Melia azadirachta L., Meliaceae.",
    "78090",
    "",
    [
      "CAS 84696-25-3 / 90063-92-6"
    ]
  ],
  [
    "ing-cosing-57852",
    "melissa-officinalis-leaf-extract",
    "Melissa Officinalis Leaf Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Melissa Officinalis Leaf Extract is an extract of the leaves of the Balmint, Melissa officinalis L., Labiatae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57852 • CAS 84082-61-1 • EC 282-007-0. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Melissa Officinalis Leaf Extract is an extract of the leaves of the Balmint, Melissa officinalis L., Labiatae.",
    "57852",
    "",
    [
      "CAS 84082-61-1"
    ]
  ],
  [
    "ing-cosing-57860",
    "mentha-arvensis-leaf-oil",
    "Mentha Arvensis Leaf Oil",
    "Tinh dầu thơm thực vật (CosIng)",
    "Fragrance",
    "essential_oil",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (Mentha Arvensis Leaf Oil is the oil derived from the leaves of the Horse Mint, Mentha arvensis L., Labiatae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #57860 • CAS 68917-18-0. Chức năng công bố: Fragrance. Mô tả kỹ thuật: Mentha Arvensis Leaf Oil is the oil derived from the leaves of the Horse Mint, Mentha arvensis L., Labiatae.",
    "57860",
    "",
    [
      "CAS 68917-18-0"
    ]
  ],
  [
    "ing-cosing-35230",
    "menthoxypropanediol",
    "Menthoxypropanediol",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Refreshing",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Refreshing. (3-[[5-methyl-2-(1-methylethyl)cyclohexyl]oxy]propane-1,2-diol).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #35230 • CAS 87061-04-9 • EC 289-296-2. Chức năng công bố: Fragrance, Refreshing. Mô tả kỹ thuật: 3-[[5-methyl-2-(1-methylethyl)cyclohexyl]oxy]propane-1,2-diol.",
    "35230",
    "",
    [
      "CAS 87061-04-9"
    ]
  ],
  [
    "ing-cosing-78159",
    "menthyl-lactate",
    "Menthyl Lactate",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Refreshing",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Refreshing. ([1R-[1.alpha.(R*),2.beta.,5.alpha.]]-5-Methyl-2-(1-methylethyl)cyclohexyl lactate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #78159 • CAS 59259-38-0 • EC 261-678-3. Chức năng công bố: Fragrance, Refreshing. Mô tả kỹ thuật: [1R-[1.alpha.(R*),2.beta.,5.alpha.]]-5-Methyl-2-(1-methylethyl)cyclohexyl lactate.",
    "78159",
    "",
    [
      "CAS 59259-38-0"
    ]
  ],
  [
    "ing-cosing-89733",
    "methoxypropylamino-cyclohexenylidene-ethoxyethylcyanoacetate",
    "Methoxypropylamino Cyclohexenylidene Ethoxyethylcyanoacetate",
    "Màng lọc chống nắng UV (CosIng)",
    "Light Stabilizer, Uv Filter",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Uv Filter. (Methoxypropylamino Cyclohexenylidene Ethoxyethylcyanoacetate is the organic compound).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89733 • CAS 1419401-88-9. Chức năng công bố: Light Stabilizer, Uv Filter. Mô tả kỹ thuật: Methoxypropylamino Cyclohexenylidene Ethoxyethylcyanoacetate is the organic compound.",
    "89733",
    "",
    [
      "CAS 1419401-88-9"
    ]
  ],
  [
    "ing-cosing-35291",
    "methyl-gluceth-20",
    "Methyl Gluceth-20",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Moisturising",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Moisturising. (Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, ether with methyl .beta.-d-glucopyranoside (4:1)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35291 • CAS 68239-42-9. Chức năng công bố: Humectant, Moisturising. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, ether with methyl .beta.-d-glucopyranoside (4:1).",
    "35291",
    "",
    [
      "CAS 68239-42-9"
    ]
  ],
  [
    "ing-cosing-78271",
    "methyl-glucose-sesquistearate",
    "Methyl Glucose Sesquistearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (D-Glucopyranoside, methyl, octadecanoate (2:3)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78271 • CAS 68936-95-8 • EC 273-049-0. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: D-Glucopyranoside, methyl, octadecanoate (2:3).",
    "78271",
    "",
    [
      "CAS 68936-95-8"
    ]
  ],
  [
    "ing-cosing-83732",
    "methyl-methacrylate",
    "Methyl Methacrylate",
    "Thành phần điều hòa da (CosIng)",
    "Anticaking, Opacifying",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anticaking, Opacifying. (2-Propenoic Acid, 2-Methyl, Methyl Ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83732 • CAS 80-62-6 • EC 201-297-1. Chức năng công bố: Anticaking, Opacifying. Mô tả kỹ thuật: 2-Propenoic Acid, 2-Methyl, Methyl Ester.",
    "83732",
    "",
    [
      "CAS 80-62-6"
    ]
  ],
  [
    "ing-cosing-98733",
    "methylheptylglycerin",
    "Methylheptylglycerin",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Deodorant, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Deodorant, Humectant. (Methylheptylglycerin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #98733 • CAS 182015-50-5. Chức năng công bố: Deodorant, Humectant. Mô tả kỹ thuật: Methylheptylglycerin.",
    "98733",
    "",
    [
      "CAS 182015-50-5"
    ]
  ],
  [
    "ing-cosing-78508",
    "microcrystalline-cellulose",
    "Microcrystalline Cellulose",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Abrasive, Absorbent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Absorbent. (Microcrystalline Cellulose is the isolated, colloidal crystalline portion of cellulose fibers).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78508 • CAS 9004-34-6 • EC 232-674-9. Chức năng công bố: Abrasive, Absorbent. Mô tả kỹ thuật: Microcrystalline Cellulose is the isolated, colloidal crystalline portion of cellulose fibers..",
    "78508",
    "",
    [
      "CAS 9004-34-6"
    ]
  ],
  [
    "ing-cosing-92425",
    "microcrystalline-wax",
    "Microcrystalline Wax",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Binding, Bulking",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Bulking. (Cera Microcristallina (EU),Hydrocarbon Waxes, Microcryst,Petroleum Wax, Microcrystalline).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #92425 • CAS 63231-60-7 • EC 264-038-1 (I). Chức năng công bố: Binding, Bulking. Mô tả kỹ thuật: Cera Microcristallina (EU),Hydrocarbon Waxes, Microcryst,Petroleum Wax, Microcrystalline.",
    "92425",
    "",
    [
      "CAS 63231-60-7"
    ]
  ],
  [
    "ing-cosing-57072",
    "myrica-cerifera-fruit-extract",
    "Myrica Cerifera Fruit Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Moisturising",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Moisturising. (Myrica Cerifera Fruit Extract is an extract of the fruit of the Bayberry, Myrica cerifera L., Myricaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57072 • CAS 84929-34-0 • EC 284-518-4. Chức năng công bố: Humectant, Moisturising. Mô tả kỹ thuật: Myrica Cerifera Fruit Extract is an extract of the fruit of the Bayberry, Myrica cerifera L., Myricaceae.",
    "57072",
    "",
    [
      "CAS 84929-34-0"
    ]
  ],
  [
    "ing-cosing-77246",
    "myristyl-alcohol",
    "Myristyl Alcohol",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Emulsion Stabilising, Skin Conditioning",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Skin Conditioning. (Tetradecanol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #77246 • CAS 112-72-1 • EC 204-000-3. Chức năng công bố: Emulsion Stabilising, Skin Conditioning. Mô tả kỹ thuật: Tetradecanol.",
    "77246",
    "",
    [
      "CAS 112-72-1"
    ]
  ],
  [
    "ing-cosing-57196",
    "myristyl-glucoside",
    "Myristyl Glucoside",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing. (Tetradecyl D-glucopyranoside).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #57196. Chức năng công bố: Cleansing. Mô tả kỹ thuật: Tetradecyl D-glucopyranoside.",
    "57196",
    "",
    []
  ],
  [
    "ing-cosing-35459",
    "myristyl-myristate",
    "Myristyl Myristate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Opacifying, Skin Conditioning",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Opacifying, Skin Conditioning. (Tetradecyl myristate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35459 • CAS 3234-85-3 • EC 221-787-9. Chức năng công bố: Opacifying, Skin Conditioning. Mô tả kỹ thuật: Tetradecyl myristate.",
    "35459",
    "",
    [
      "CAS 3234-85-3"
    ]
  ],
  [
    "ing-cosing-35469",
    "myrtrimonium-bromide",
    "Myrtrimonium Bromide",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Tetradonium bromide).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/44 của EU CosIng.",
    "EU CosIng Ref #35469 • CAS 1119-97-7 • EC 214-291-9 • Annex V/44. Chức năng công bố: Preservative. Mô tả kỹ thuật: Tetradonium bromide.",
    "35469",
    "V/44",
    [
      "tetradonium bromide",
      "CAS 1119-97-7"
    ]
  ],
  [
    "ing-cosing-57320",
    "narcissus-tazetta-bulb-extract",
    "Narcissus Tazetta Bulb Extract",
    "Thành phần điều hòa da (CosIng)",
    "Astringent, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Astringent, Hair Conditioning. (Narcissus Tazetta Bulb Extract is an extract of the bulbs of the Yellow Daffodil, Narcissus tazetta L., Agavaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57320. Chức năng công bố: Astringent, Hair Conditioning. Mô tả kỹ thuật: Narcissus Tazetta Bulb Extract is an extract of the bulbs of the Yellow Daffodil, Narcissus tazetta L., Agavaceae.",
    "57320",
    "",
    []
  ],
  [
    "ing-cosing-57325",
    "nelumbium-speciosum-flower-extract",
    "Nelumbium Speciosum Flower Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Nelumbium Speciosum Flower Extract is an extract of the flowers of the Sacred Lotus, Nelumbium speciosum, Nymphaeaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57325 • CAS 85085-51-4 • EC 285-379-2. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Nelumbium Speciosum Flower Extract is an extract of the flowers of the Sacred Lotus, Nelumbium speciosum, Nymphaeaceae.",
    "57325",
    "",
    [
      "CAS 85085-51-4"
    ]
  ],
  [
    "ing-cosing-57338",
    "neopentyl-glycol-diheptanoate",
    "Neopentyl Glycol Diheptanoate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (2,2-Dimethyl-1,3-propanediyl diheptanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57338 • CAS 27841-04-9 (1)/ 85711-80-4 (generic)/ 68855-18-5 (3) • EC 288-342-9 1I)/ 272-469-1 (2). Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: 2,2-Dimethyl-1,3-propanediyl diheptanoate.",
    "57338",
    "",
    []
  ],
  [
    "ing-cosing-57418",
    "nonapeptide-1",
    "Nonapeptide-1",
    "Thành phần điều hòa da (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Nonapeptide-1 is a synthetic nonapeptide derived from arginine, lysine, methionine, phenylalanine, proline, tryptophan and valine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57418. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Nonapeptide-1 is a synthetic nonapeptide derived from arginine, lysine, methionine, phenylalanine, proline, tryptophan and valine.",
    "57418",
    "",
    []
  ],
  [
    "ing-cosing-35559",
    "nordihydroguaiaretic-acid",
    "Nordihydroguaiaretic Acid",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (4,4'-(2,3-Dimethyltetramethylene)dipyrocatechol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35559 • CAS 500-38-9 • EC 207-903-0. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: 4,4'-(2,3-Dimethyltetramethylene)dipyrocatechol.",
    "35559",
    "",
    [
      "CAS 500-38-9"
    ]
  ],
  [
    "ing-cosing-35565",
    "nylon-12",
    "Nylon-12",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Bulking, Opacifying",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bulking, Opacifying. (Azacyclotridecan-2-one, homopolymer).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35565 • CAS 25038-74-8. Chức năng công bố: Bulking, Opacifying. Mô tả kỹ thuật: Azacyclotridecan-2-one, homopolymer.",
    "35565",
    "",
    [
      "CAS 25038-74-8"
    ]
  ],
  [
    "ing-cosing-35568",
    "nylon-66",
    "Nylon-66",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Bulking, Opacifying",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bulking, Opacifying. (Poly[imino(1,6-dioxo-1,6-hexanediyl)imino-1,6-hexanediyl]).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35568 • CAS 32131-17-2. Chức năng công bố: Bulking, Opacifying. Mô tả kỹ thuật: Poly[imino(1,6-dioxo-1,6-hexanediyl)imino-1,6-hexanediyl].",
    "35568",
    "",
    [
      "CAS 32131-17-2"
    ]
  ],
  [
    "ing-cosing-57511",
    "ocimum-sanctum-leaf-extract",
    "Ocimum Sanctum Leaf Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Ocimum Sanctum Leaf Extract is an extract of the leaves of Ocimum sanctum, Labiatae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57511 • CAS 91845-35-1 • EC 295-208-3. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Ocimum Sanctum Leaf Extract is an extract of the leaves of Ocimum sanctum, Labiatae.",
    "57511",
    "",
    [
      "CAS 91845-35-1"
    ]
  ],
  [
    "ing-cosing-35610",
    "octyldodecanol",
    "Octyldodecanol",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (2-Octyldodecan-1-ol).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #35610 • CAS 5333-42-6 • EC 226-242-9. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: 2-Octyldodecan-1-ol.",
    "35610",
    "",
    [
      "CAS 5333-42-6"
    ]
  ],
  [
    "ing-cosing-35629",
    "octyldodecyl-neopentanoate",
    "Octyldodecyl Neopentanoate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (Propanoic acid, 2,2-dimethyl-, 2-octyldodecyl ester).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35629 • CAS - • EC -. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: Propanoic acid, 2,2-dimethyl-, 2-octyldodecyl ester.",
    "35629",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-35639",
    "oenothera-biennis-oil",
    "Oenothera Biennis Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (Oenothera Biennis Oil is the fixed oil derived from the seeds of the Evening Primrose, Oenothera biennis, Onagraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35639 • CAS 90028-66-3 • EC 289-859-2. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: Oenothera Biennis Oil is the fixed oil derived from the seeds of the Evening Primrose, Oenothera biennis, Onagraceae.",
    "35639",
    "",
    [
      "CAS 90028-66-3"
    ]
  ],
  [
    "ing-cosing-57708",
    "oleanolic-acid",
    "Oleanolic Acid",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (3beta-Hydroxyolean-12-en-28-oic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57708 • CAS 508-02-1 • EC 208-081-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: 3beta-Hydroxyolean-12-en-28-oic acid.",
    "57708",
    "",
    [
      "CAS 508-02-1"
    ]
  ],
  [
    "ing-cosing-77906",
    "oleic-acid",
    "Oleic Acid",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning - Emollient, Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Surfactant - Emulsifying. (9-Octadecenoic acid (9Z)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #77906 • CAS 112-80-1 • EC 204-007-1. Chức năng công bố: Skin Conditioning - Emollient, Surfactant - Emulsifying. Mô tả kỹ thuật: 9-Octadecenoic acid (9Z)-.",
    "77906",
    "",
    [
      "CAS 112-80-1"
    ]
  ],
  [
    "ing-cosing-78007",
    "oleth-3-phosphate",
    "Oleth-3 Phosphate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing. (Poly(oxy-1,2-ethanediyl), .alpha.-9-octadecenyl-.omega.-hydroxy- (Z)-, phosphate (3 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #78007 • CAS 39464-69-2. Chức năng công bố: Surfactant - Cleansing. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-9-octadecenyl-.omega.-hydroxy- (Z)-, phosphate (3 mol EO average molar ratio).",
    "78007",
    "",
    [
      "CAS 39464-69-2"
    ]
  ],
  [
    "ing-cosing-87354",
    "olive-oil-glycereth-8-esters",
    "Olive Oil Glycereth-8 Esters",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning - Emollient, Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Surfactant - Emulsifying. (Olive Oil Glycereth-8 Esters is the product obtained by the transesterification of Glycereth-8 with Olea Europaea (Olive) Oil).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87354 • CAS - • EC -. Chức năng công bố: Skin Conditioning - Emollient, Surfactant - Emulsifying. Mô tả kỹ thuật: Olive Oil Glycereth-8 Esters is the product obtained by the transesterification of Glycereth-8 with Olea Europaea (Olive) Oil.",
    "87354",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-57875",
    "olive-oil-peg-7-esters",
    "Olive Oil PEG-7 Esters",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning - Emollient, Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Surfactant - Emulsifying. (Olive oil, transesterification product with polyethylene glycol (7 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57875 • CAS 103819-46-1. Chức năng công bố: Skin Conditioning - Emollient, Surfactant - Emulsifying. Mô tả kỹ thuật: Olive oil, transesterification product with polyethylene glycol (7 mol EO average molar ratio).",
    "57875",
    "",
    [
      "CAS 103819-46-1"
    ]
  ],
  [
    "ing-cosing-35752",
    "oryza-sativa-bran-oil",
    "Oryza Sativa Bran Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Oryza Sativa Bran Oil is the fixed oil expressed from the bran of the Rice, Oryza sativa L., Poaceae. It consists primarily of the glyceride).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35752 • CAS 68553-81-1; 84696-37-7 • EC 271-397-8. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Oryza Sativa Bran Oil is the fixed oil expressed from the bran of the Rice, Oryza sativa L., Poaceae. It consists primarily of the glycerides of the f.",
    "35752",
    "",
    [
      "CAS 68553-81-1; 84696-37-7"
    ]
  ],
  [
    "ing-cosing-92539",
    "oryza-sativa-bran-wax",
    "Oryza Sativa Bran Wax",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (AEC Rice Wax,Oryza Sative Bran Wax,Rice Bran Wax,Rice Wax).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #92539 • CAS 8016-60-2 • EC 232-409-7. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: AEC Rice Wax,Oryza Sative Bran Wax,Rice Bran Wax,Rice Wax.",
    "92539",
    "",
    [
      "CAS 8016-60-2"
    ]
  ],
  [
    "ing-cosing-35753",
    "oryza-sativa-cera",
    "Oryza Sativa Cera",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Oryza Sativa Cera is a wax obtained from the Rice, Oryza sativa L., Poaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35753 • CAS 8016-60-2 • EC 232-409-7. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Oryza Sativa Cera is a wax obtained from the Rice, Oryza sativa L., Poaceae.",
    "35753",
    "",
    [
      "CAS 8016-60-2"
    ]
  ],
  [
    "ing-cosing-35755",
    "oryza-sativa-germ-oil",
    "Oryza Sativa Germ Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (Oryza Sativa Germ Oil is the fixed oil obtained by the expression of the germs of the Rice, Oryza sativa L., Poaceae. It consists primarily).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35755 • CAS 90106-37-9 • EC -. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: Oryza Sativa Germ Oil is the fixed oil obtained by the expression of the germs of the Rice, Oryza sativa L., Poaceae. It consists primarily of the gly.",
    "35755",
    "",
    [
      "CAS 90106-37-9"
    ]
  ],
  [
    "ing-cosing-57979",
    "oryza-sativa-lees-extract",
    "Oryza Sativa Lees Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Oryza Sativa Lees Extract is an extract of the solid residue obtained after fermentation of the Rice (Oryza sativa L., Gramineae) in the man).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57979 • CAS 68553-81-1 • EC 271-397-8. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Oryza Sativa Lees Extract is an extract of the solid residue obtained after fermentation of the Rice (Oryza sativa L., Gramineae) in the manufacture o.",
    "57979",
    "",
    [
      "CAS 68553-81-1"
    ]
  ],
  [
    "ing-cosing-35757",
    "oryza-sativa-starch",
    "Oryza Sativa Starch",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Absorbent, Binding",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent, Binding. (Oryza Sativa Starch is a high-polymeric carbohydrate material derived from the peeled seeds of the Rice, Oryza sativa L., Poaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #35757 • CAS 9005-25-8 • EC 232-679-6. Chức năng công bố: Absorbent, Binding. Mô tả kỹ thuật: Oryza Sativa Starch is a high-polymeric carbohydrate material derived from the peeled seeds of the Rice, Oryza sativa L., Poaceae.",
    "35757",
    "",
    [
      "starch",
      "CAS 9005-25-8"
    ]
  ],
  [
    "ing-cosing-35837",
    "p-anisic-acid",
    "P-anisic Acid",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (Benzoic acid, 4-methoxy-).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #35837 • CAS 100-09-4 • EC 202-818-5. Chức năng công bố: Fragrance. Mô tả kỹ thuật: Benzoic acid, 4-methoxy-.",
    "35837",
    "",
    [
      "CAS 100-09-4"
    ]
  ],
  [
    "ing-cosing-58069",
    "paeonia-officinalis-flower-extract",
    "Paeonia Officinalis Flower Extract",
    "Thành phần điều hòa da (CosIng)",
    "Tonic",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Tonic. (Paeonia Officinalis Flower Extract is an extract of the flowers of the Peony, Paeonia officinalis L., Ranunculaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58069 • CAS 84929-40-8 • EC 284-523-1. Chức năng công bố: Tonic. Mô tả kỹ thuật: Paeonia Officinalis Flower Extract is an extract of the flowers of the Peony, Paeonia officinalis L., Ranunculaceae.",
    "58069",
    "",
    [
      "CAS 84929-40-8"
    ]
  ],
  [
    "ing-cosing-58072",
    "paeonia-suffruticosa-root-extract",
    "Paeonia Suffruticosa Root Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Protecting. (Paeonia Suffruticosa Root Extract is an extract of the roots of the Chinese Peony, Paeonia suffruticosa, Ranunculaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58072 • CAS 223747-88-4. Chức năng công bố: Skin Protecting. Mô tả kỹ thuật: Paeonia Suffruticosa Root Extract is an extract of the roots of the Chinese Peony, Paeonia suffruticosa, Ranunculaceae.",
    "58072",
    "",
    [
      "CAS 223747-88-4"
    ]
  ],
  [
    "ing-cosing-83666",
    "palmitoyl-dipeptide-5-diaminobutyroyl-hydroxythreonine",
    "Palmitoyl Dipeptide-5 Diaminobutyroyl Hydroxythreonine",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Palmitoyl Dipeptide-5 Diaminobutyroyl Hydroxythreonine is the product of the reaction of palmitic acid and diaminobutyroyl hydroxythreonine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83666 • CAS - • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Palmitoyl Dipeptide-5 Diaminobutyroyl Hydroxythreonine is the product of the reaction of palmitic acid and diaminobutyroyl hydroxythreonine with Dipep.",
    "83666",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-85259",
    "palmitoyl-dipeptide-5-diaminohydroxybutyrate",
    "Palmitoyl Dipeptide-5 Diaminohydroxybutyrate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Palmitoyl Dipeptide-5 Diaminohydroxybutyrate is the product of the reaction of palmitic acid and diaminohydroxybutyric acid with Dipeptide-5).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85259 • CAS - • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Palmitoyl Dipeptide-5 Diaminohydroxybutyrate is the product of the reaction of palmitic acid and diaminohydroxybutyric acid with Dipeptide-5.",
    "85259",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-56920",
    "palmitoyl-tripeptide-5",
    "Palmitoyl Tripeptide-5",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning - Miscellaneous",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Miscellaneous. (Palmitoyl Tripeptide-5 is the reaction product of palmitic acid and Tripeptide-5).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56920 • CAS 623172-55-4/623172-56-5 • EC -. Chức năng công bố: Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Palmitoyl Tripeptide-5 is the reaction product of palmitic acid and Tripeptide-5.",
    "56920",
    "",
    [
      "CAS 623172-55-4/623172-56-5"
    ]
  ],
  [
    "ing-cosing-56922",
    "panax-ginseng-root-extract",
    "Panax Ginseng Root Extract",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Hair Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning - Emollient. (Panax Ginseng Root Extract is an extract of the roots of the Ginseng, Panax ginseng, Araliaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56922 • CAS 84650-12-4 • EC 283-493-7. Chức năng công bố: Hair Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Panax Ginseng Root Extract is an extract of the roots of the Ginseng, Panax ginseng, Araliaceae.",
    "56922",
    "",
    [
      "CAS 84650-12-4"
    ]
  ],
  [
    "ing-cosing-56935",
    "pantolactone",
    "Pantolactone",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (2(3H)-Furanone, dihydro-3-hydroxy-4,4-dimethyl-, (R)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #56935 • CAS 599-04-2; 79-50-5 • EC 209-963-3; 201-210-7. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: 2(3H)-Furanone, dihydro-3-hydroxy-4,4-dimethyl-, (R)-.",
    "56935",
    "",
    [
      "CAS 599-04-2; 79-50-5"
    ]
  ],
  [
    "ing-cosing-77009",
    "pantothenic-acid",
    "Pantothenic Acid",
    "Thành phần điều hòa da (CosIng)",
    "Antistatic, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (Propanoic acid, 3-(2,4-dihydroxy-3,3-dimethyl-1-oxobutyl)amino-, (R)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #77009 • CAS 79-83-4 • EC 201-229-0. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: Propanoic acid, 3-(2,4-dihydroxy-3,3-dimethyl-1-oxobutyl)amino-, (R)-.",
    "77009",
    "",
    [
      "CAS 79-83-4"
    ]
  ],
  [
    "ing-cosing-91023",
    "paraffin",
    "Paraffin",
    "Hương liệu / Tạo mùi (CosIng)",
    "Perfuming, Skin Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Perfuming, Skin Conditioning. (Paraffin is a solid mixture of hydrocarbons obtained from petroleum characterized by relatively large crystals).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #91023 • CAS 8002-74-2; 64742-51-4 • EC 232-315-6; 265-154-5. Chức năng công bố: Perfuming, Skin Conditioning. Mô tả kỹ thuật: Paraffin is a solid mixture of hydrocarbons obtained from petroleum characterized by relatively large crystals..",
    "91023",
    "",
    [
      "CAS 8002-74-2; 64742-51-4"
    ]
  ],
  [
    "ing-cosing-77273",
    "peg-10",
    "PEG-10",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Solvent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Solvent. (Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, (10 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #77273 • CAS 25322-68-3. Chức năng công bố: Humectant, Solvent. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, (10 mol EO average molar ratio).",
    "77273",
    "",
    [
      "CAS 25322-68-3"
    ]
  ],
  [
    "ing-cosing-57344",
    "peg-10-dimethicone",
    "PEG-10 Dimethicone",
    "Thành phần điều hòa da (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (SilIcones and siloxanes, dimethyl, hydropoly(oxy-1,2-ethanediyl methyl, trimethylsilyl terminated (10 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57344. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: SilIcones and siloxanes, dimethyl, hydropoly(oxy-1,2-ethanediyl methyl, trimethylsilyl terminated (10 mol EO average molar ratio).",
    "57344",
    "",
    []
  ],
  [
    "ing-cosing-77463",
    "peg-12",
    "PEG-12",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Solvent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Solvent. (Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, (12 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #77463 • CAS 25322-68-3. Chức năng công bố: Humectant, Solvent. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, (12 mol EO average molar ratio).",
    "77463",
    "",
    [
      "CAS 25322-68-3"
    ]
  ],
  [
    "ing-cosing-57431",
    "peg-12-dimethicone",
    "PEG-12 Dimethicone",
    "Thành phần điều hòa da (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Silicones and siloxanes, dimethyl, hydropoly(oxy-1,2-ethanediyl methyl, trimethylsilyl terminated (12 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57431. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Silicones and siloxanes, dimethyl, hydropoly(oxy-1,2-ethanediyl methyl, trimethylsilyl terminated (12 mol EO average molar ratio).",
    "57431",
    "",
    []
  ],
  [
    "ing-cosing-77545",
    "peg-120-methyl-glucose-dioleate",
    "PEG-120 Methyl Glucose Dioleate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, ether with methyl d-glucopyranoside 2,6-bis[(Z)-9-octadecenoate] (2:1) (120 mol EO).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #77545 • CAS 86893-19-8. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, ether with methyl d-glucopyranoside 2,6-bis[(Z)-9-octadecenoate] (2:1) (120 mol EO average m.",
    "77545",
    "",
    [
      "CAS 86893-19-8"
    ]
  ],
  [
    "ing-cosing-77719",
    "peg-150-pentaerythrityl-tetrastearate",
    "PEG-150 Pentaerythrityl Tetrastearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (2,2-Bis(hydroxymethyl)-1,3-propanediol, ethoxylated, tetraoctadecanoates (150 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #77719. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: 2,2-Bis(hydroxymethyl)-1,3-propanediol, ethoxylated, tetraoctadecanoates (150 mol EO average molar ratio).",
    "77719",
    "",
    []
  ],
  [
    "ing-cosing-57721",
    "peg-20-glyceryl-triisostearate",
    "PEG-20 Glyceryl Triisostearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning - Emollient, Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl), .alpha.,.alpha.',.alpha.''-1,2,3-propanetriyltris-.omega.-[(1-oxo-16-methylheptadecyl))oxy]-, (20 mol EO average m).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57721. Chức năng công bố: Skin Conditioning - Emollient, Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.,.alpha.',.alpha.''-1,2,3-propanetriyltris-.omega.-[(1-oxo-16-methylheptadecyl))oxy]-, (20 mol EO average molar ratio.",
    "57721",
    "",
    []
  ],
  [
    "ing-cosing-78048",
    "peg-20-methyl-glucose-sesquistearate",
    "PEG-20 Methyl Glucose Sesquistearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, ether with methyl .beta.-d-glucopyranoside (4:1), octadecanoate (2:3) (20 mol EO a).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78048 • CAS 68389-70-8. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, ether with methyl .beta.-d-glucopyranoside (4:1), octadecanoate (2:3) (20 mol EO average mol.",
    "78048",
    "",
    [
      "CAS 68389-70-8"
    ]
  ],
  [
    "ing-cosing-78054",
    "peg-20-stearate",
    "PEG-20 Stearate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Surfactant - Cleansing",
    "humectant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Humectant, Surfactant - Cleansing. (Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxooctadecyl)-.omega.-hydroxy- (20 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #78054 • CAS 9004-99-3 • EC -. Chức năng công bố: Humectant, Surfactant - Cleansing. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxooctadecyl)-.omega.-hydroxy- (20 mol EO average molar ratio).",
    "78054",
    "",
    [
      "CAS 9004-99-3"
    ]
  ],
  [
    "ing-cosing-78123",
    "peg-240",
    "PEG-240",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Solvent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Solvent. (Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, (240 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78123 • CAS 25322-68-3 • EC -. Chức năng công bố: Humectant, Solvent. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, (240 mol EO average molar ratio).",
    "78123",
    "",
    [
      "CAS 25322-68-3"
    ]
  ],
  [
    "ing-cosing-57906",
    "peg-240-hdi-copolymer-bis-decyltetradeceth-20-ether",
    "Peg-240/Hdi Copolymer BIS-Decyltetradeceth-20 Ether",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Light Stabilizer, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Viscosity Controlling. (Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy- (240 mol EO average), copolymer with 1,6-hexanediisocyanate, diether with alpha-(2-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57906 • CAS - • EC -. Chức năng công bố: Light Stabilizer, Viscosity Controlling. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy- (240 mol EO average), copolymer with 1,6-hexanediisocyanate, diether with alpha-(2-decyltetra.",
    "57906",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-78224",
    "peg-30-dipolyhydroxystearate",
    "PEG-30 Dipolyhydroxystearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (12-Hydroxyoctadecanoic acid, homopolymer, diesters with .alpha.-hydro-.omega.-hydroxypoly(oxy-1,2-ethanediyl) (30 mol EO average molar ratio).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78224. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: 12-Hydroxyoctadecanoic acid, homopolymer, diesters with .alpha.-hydro-.omega.-hydroxypoly(oxy-1,2-ethanediyl) (30 mol EO average molar ratio).",
    "78224",
    "",
    []
  ],
  [
    "ing-cosing-78305",
    "peg-32",
    "PEG-32",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Solvent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Solvent. (Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, (32 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78305 • CAS 25322-68-3. Chức năng công bố: Humectant, Solvent. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, (32 mol EO average molar ratio).",
    "78305",
    "",
    [
      "macrogol 1540",
      "CAS 25322-68-3"
    ]
  ],
  [
    "ing-cosing-78322",
    "peg-4",
    "PEG-4",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Solvent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Solvent. (Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy- (4 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78322 • CAS 25322-68-3. Chức năng công bố: Humectant, Solvent. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy- (4 mol EO average molar ratio).",
    "78322",
    "",
    [
      "macrogol 200",
      "CAS 25322-68-3"
    ]
  ],
  [
    "ing-cosing-78325",
    "peg-4-dilaurate",
    "PEG-4 Dilaurate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxododecyl)-.omega.-[(1-oxododecyl)oxy]- (4 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78325 • CAS 9005-02-1. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxododecyl)-.omega.-[(1-oxododecyl)oxy]- (4 mol EO average molar ratio).",
    "78325",
    "",
    [
      "CAS 9005-02-1"
    ]
  ],
  [
    "ing-cosing-78437",
    "peg-4-laurate",
    "PEG-4 Laurate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxododecyl)-.omega.-hydroxy- (4 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #78437 • CAS 9004-81-3. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxododecyl)-.omega.-hydroxy- (4 mol EO average molar ratio).",
    "78437",
    "",
    [
      "CAS 9004-81-3"
    ]
  ],
  [
    "ing-cosing-76904",
    "peg-40-stearate",
    "PEG-40 Stearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxooctadecyl)-.omega.-hydroxy- (40 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #76904 • CAS 9004-99-3 • EC -. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxooctadecyl)-.omega.-hydroxy- (40 mol EO average molar ratio).",
    "76904",
    "",
    [
      "macrogol ester 2000",
      "CAS 9004-99-3"
    ]
  ],
  [
    "ing-cosing-76924",
    "peg-5-ethylhexanoate",
    "PEG-5 Ethylhexanoate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (2-Ethylhexanoic acid, ethoxylated (5 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #76924. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: 2-Ethylhexanoic acid, ethoxylated (5 mol EO average molar ratio).",
    "76924",
    "",
    []
  ],
  [
    "ing-cosing-77116",
    "peg-55-propylene-glycol-oleate",
    "PEG-55 Propylene Glycol Oleate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Viscosity Controlling",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Viscosity Controlling. (Poly(oxy-1,2-ethanediyl), .alpha.-(2-(1-oxo-9-(Z)-octadecenyl)oxy-1-methylethyl)-.omega.-hydroxy- (55 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #77116 • CAS 86481-08-5 • EC -. Chức năng công bố: Surfactant - Cleansing, Viscosity Controlling. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-(2-(1-oxo-9-(Z)-octadecenyl)oxy-1-methylethyl)-.omega.-hydroxy- (55 mol EO average molar ratio).",
    "77116",
    "",
    [
      "CAS 86481-08-5"
    ]
  ],
  [
    "ing-cosing-77118",
    "peg-6",
    "PEG-6",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Solvent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Solvent. (.Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, (6 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #77118 • CAS 25322-68-3. Chức năng công bố: Humectant, Solvent. Mô tả kỹ thuật: .Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, (6 mol EO average molar ratio).",
    "77118",
    "",
    [
      "CAS 25322-68-3"
    ]
  ],
  [
    "ing-cosing-77214",
    "peg-60-almond-glycerides",
    "PEG-60 Almond Glycerides",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Mono- and diglycerides, almond oil, ethoxylated (60 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #77214 • CAS 226993-90-4. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Mono- and diglycerides, almond oil, ethoxylated (60 mol EO average molar ratio).",
    "77214",
    "",
    [
      "CAS 226993-90-4"
    ]
  ],
  [
    "ing-cosing-57156",
    "peg-7-caprylic-capric-glycerides",
    "PEG-7 Caprylic/Capric Glycerides",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Mono-, di- and triglycerides, C8-10, ethoxylated (7 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57156 • CAS - • EC -. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Mono-, di- and triglycerides, C8-10, ethoxylated (7 mol EO average molar ratio).",
    "57156",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-77274",
    "peg-7-glyceryl-cocoate",
    "PEG-7 Glyceryl Cocoate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl), .alpha.,.alpha.',.alpha.''-1,2,3-propanetriyltris-.omega.-hydroxy-, monococonut acid ester (7 mol EO average molar).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #77274 • CAS 66105-29-1, 68201-46-7. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.,.alpha.',.alpha.''-1,2,3-propanetriyltris-.omega.-hydroxy-, monococonut acid ester (7 mol EO average molar ratio).",
    "77274",
    "",
    [
      "CAS 66105-29-1, 68201-46-7"
    ]
  ],
  [
    "ing-cosing-86276",
    "peg-7-trimethylolpropane-coconut-ether",
    "PEG-7 Trimethylolpropane Coconut Ether",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (PEG-7 Trimethylolpropane Coconut Ether is a polyethylene glycol derivative of the ether of Coconut Alcohol and Trimethylolpropane containing).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #86276 • CAS - • EC -. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: PEG-7 Trimethylolpropane Coconut Ether is a polyethylene glycol derivative of the ether of Coconut Alcohol and Trimethylolpropane containing an averag.",
    "86276",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-77300",
    "peg-75-stearate",
    "PEG-75 Stearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing. (Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxooctadecyl)-.omega.-hydroxy- (75 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #77300 • CAS 9004-99-3. Chức năng công bố: Surfactant - Cleansing. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxooctadecyl)-.omega.-hydroxy- (75 mol EO average molar ratio).",
    "77300",
    "",
    [
      "CAS 9004-99-3"
    ]
  ],
  [
    "ing-cosing-77303",
    "peg-8",
    "PEG-8",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Solvent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Solvent. (.Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, (8 mol EO average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #77303 • CAS 5117-19-1 / 25322-68-3 (generic) • EC 225-856-4. Chức năng công bố: Humectant, Solvent. Mô tả kỹ thuật: .Poly(oxy-1,2-ethanediyl), .alpha.-hydro-.omega.-hydroxy-, (8 mol EO average molar ratio).",
    "77303",
    "",
    [
      "CAS 5117-19-1 / 25322-68-3 (generic)"
    ]
  ],
  [
    "ing-cosing-77387",
    "peg-8-laurate",
    "PEG-8 Laurate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxododecyl)-.omega.-hydroxy- (8 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #77387 • CAS 9004-81-3. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxododecyl)-.omega.-hydroxy- (8 mol EO average molar ratio).",
    "77387",
    "",
    [
      "CAS 9004-81-3"
    ]
  ],
  [
    "ing-cosing-77398",
    "peg-8-stearate",
    "PEG-8 Stearate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Surfactant - Cleansing",
    "humectant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Humectant, Surfactant - Cleansing. (Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxooctadecyl)-.omega.-hydroxy- (8 mol EO average molar ratio)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #77398 • CAS 9004-99-3. Chức năng công bố: Humectant, Surfactant - Cleansing. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-(1-oxooctadecyl)-.omega.-hydroxy- (8 mol EO average molar ratio).",
    "77398",
    "",
    [
      "polyoxyl 8 stearate",
      "CAS 9004-99-3"
    ]
  ],
  [
    "ing-cosing-57094",
    "peg-ppg-polybutylene-glycol-8-5-3-glycerin",
    "PEG/PPG/Polybutylene Glycol-8/5/3 Glycerin",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (1,2,3-Propanetriol, ethoxylated, propoxylated, polymers with ethyloxirane (8 mol EO, 5 mol PO, 3 mol BO avearge)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #57094. Chức năng công bố: Humectant. Mô tả kỹ thuật: 1,2,3-Propanetriol, ethoxylated, propoxylated, polymers with ethyloxirane (8 mol EO, 5 mol PO, 3 mol BO avearge).",
    "57094",
    "",
    []
  ],
  [
    "ing-cosing-57527",
    "pelargonium-graveolens-flower-oil",
    "Pelargonium Graveolens Flower Oil",
    "Tinh dầu thơm thực vật (CosIng)",
    "Fragrance",
    "essential_oil",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (Pelargonium Graveolens Flower Oil is the volatile oil obtained from the flowers of the Bourbon Geranium, Pelargonium graveolens (L.), Gerani).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #57527 • CAS 90082-51-2 / 8000-46-2 • EC 290-140-0 / -. Chức năng công bố: Fragrance. Mô tả kỹ thuật: Pelargonium Graveolens Flower Oil is the volatile oil obtained from the flowers of the Bourbon Geranium, Pelargonium graveolens (L.), Geraniaceae.",
    "57527",
    "",
    [
      "CAS 90082-51-2 / 8000-46-2"
    ]
  ],
  [
    "ing-cosing-36458",
    "pentaerythrityl-distearate",
    "Pentaerythrityl Distearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (2,2-bis(Hydroxymethyl)propane-1,3-diyl distearate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #36458 • CAS 13081-97-5 • EC 235-991-0. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: 2,2-bis(Hydroxymethyl)propane-1,3-diyl distearate.",
    "36458",
    "",
    [
      "CAS 13081-97-5"
    ]
  ],
  [
    "ing-cosing-58972",
    "pentaerythrityl-tetra-di-t-butyl-hydroxyhydrocinnamate",
    "Pentaerythrityl Tetra-di-t-butyl Hydroxyhydrocinnamate",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Benzenepropanoic acid, 3,5-bis(1,1-dimethylethyl)-4-hydroxy-, 2,2-bis[[3-[3,5-bis(1,1-dimethylethyl)-4-hydroxyphenyl]-1-oxopropoxy] methyl]-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58972 • CAS 6683-19-8 • EC 229-722-6. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Benzenepropanoic acid, 3,5-bis(1,1-dimethylethyl)-4-hydroxy-, 2,2-bis[[3-[3,5-bis(1,1-dimethylethyl)-4-hydroxyphenyl]-1-oxopropoxy] methyl]-1,3-propan.",
    "58972",
    "",
    [
      "CAS 6683-19-8"
    ]
  ],
  [
    "ing-cosing-36471",
    "pentaerythrityl-tetraethylhexanoate",
    "Pentaerythrityl Tetraethylhexanoate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient, Viscosity Controlling",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Viscosity Controlling. (2,2-bis[[(2-Ethyl-1-oxohexyl)oxy]methyl]propane-1,3-diyl bis(2-ethylhexanoate)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #36471 • CAS 7299-99-2 • EC 230-743-8. Chức năng công bố: Skin Conditioning - Emollient, Viscosity Controlling. Mô tả kỹ thuật: 2,2-bis[[(2-Ethyl-1-oxohexyl)oxy]methyl]propane-1,3-diyl bis(2-ethylhexanoate).",
    "36471",
    "",
    [
      "CAS 7299-99-2"
    ]
  ],
  [
    "ing-cosing-36473",
    "pentaerythrityl-tetraisostearate",
    "Pentaerythrityl Tetraisostearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning - Emollient, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Surfactant - Cleansing. (2,2-bis[[(1-Oxoisooctadecyl)oxy]methyl]-1,3-propanediyl bis(isooctadecanoate)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #36473 • CAS 62125-22-8 • EC 263-423-1. Chức năng công bố: Skin Conditioning - Emollient, Surfactant - Cleansing. Mô tả kỹ thuật: 2,2-bis[[(1-Oxoisooctadecyl)oxy]methyl]-1,3-propanediyl bis(isooctadecanoate).",
    "36473",
    "",
    [
      "CAS 62125-22-8"
    ]
  ],
  [
    "ing-cosing-59093",
    "perlite",
    "Perlite",
    "Khoáng chất thấm dầu / Tạo ráo (CosIng)",
    "Absorbent, Bulking",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent, Bulking. (Inert siliceous material consisting chiefly of silicon, aluminum, sodium and potassium oxides).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59093 • CAS 130885-09-5. Chức năng công bố: Absorbent, Bulking. Mô tả kỹ thuật: Inert siliceous material consisting chiefly of silicon, aluminum, sodium and potassium oxides.",
    "59093",
    "",
    [
      "CAS 130885-09-5"
    ]
  ],
  [
    "ing-cosing-59096",
    "persea-gratissima-fruit-extract",
    "Persea Gratissima Fruit Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Moisturising, Skin Conditioning",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Moisturising, Skin Conditioning. (Persea Gratissima Fruit Extract is an extract of the fruit of the Avocado, Persea gratissima, Lauraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59096 • CAS 8024-32-6 • EC 232-428-0. Chức năng công bố: Moisturising, Skin Conditioning. Mô tả kỹ thuật: Persea Gratissima Fruit Extract is an extract of the fruit of the Avocado, Persea gratissima, Lauraceae.",
    "59096",
    "",
    [
      "CAS 8024-32-6"
    ]
  ],
  [
    "ing-cosing-79502",
    "persea-gratissima-oil",
    "Persea Gratissima Oil",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Persea Gratissima Oil is the fixed oil obtained by pressing the dehydrated sliced flesh of the avocado pear, Persea gratissima, Lauraceae. I).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79502 • CAS 8024-32-6 • EC 232-428-0. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Persea Gratissima Oil is the fixed oil obtained by pressing the dehydrated sliced flesh of the avocado pear, Persea gratissima, Lauraceae. It consists.",
    "79502",
    "",
    [
      "CAS 8024-32-6"
    ]
  ],
  [
    "ing-cosing-79596",
    "phenethyl-acetate",
    "Phenethyl Acetate",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (Phenethyl acetate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #79596 • CAS 103-45-7 • EC 203-113-5. Chức năng công bố: Fragrance. Mô tả kỹ thuật: Phenethyl acetate.",
    "79596",
    "",
    [
      "CAS 103-45-7"
    ]
  ],
  [
    "ing-cosing-36519",
    "phenethyl-alcohol",
    "Phenethyl Alcohol",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (2-Phenylethanol).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #36519 • CAS 60-12-8 • EC 200-456-2. Chức năng công bố: Fragrance. Mô tả kỹ thuật: 2-Phenylethanol.",
    "36519",
    "",
    [
      "phenylethyl alcohol",
      "CAS 60-12-8"
    ]
  ],
  [
    "ing-cosing-79707",
    "phenylpropanol",
    "Phenylpropanol",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (3-Phenylpropan-1-ol; Phenethyl carbinol).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #79707 • CAS 1335-12-2 / 122-97-4 • EC 215-621-4 / 204-587-6. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: 3-Phenylpropan-1-ol; Phenethyl carbinol.",
    "79707",
    "",
    [
      "CAS 1335-12-2 / 122-97-4"
    ]
  ],
  [
    "ing-cosing-79710",
    "phosphatidylcholine",
    "Phosphatidylcholine",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning, Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Surfactant - Emulsifying. (Lecithins, egg yolk).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79710 • CAS 8002-43-5 • EC 232-307-2. Chức năng công bố: Skin Conditioning, Surfactant - Emulsifying. Mô tả kỹ thuật: Lecithins, egg yolk.",
    "79710",
    "",
    [
      "CAS 8002-43-5"
    ]
  ],
  [
    "ing-cosing-79711",
    "phospholipids",
    "Phospholipids",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Phospholipids).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79711 • CAS 123465-35-0. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Phospholipids.",
    "79711",
    "",
    [
      "CAS 123465-35-0"
    ]
  ],
  [
    "ing-cosing-36546",
    "phosphoric-acid",
    "Phosphoric Acid",
    "Chất điều chỉnh & đệm pH (CosIng)",
    "Buffering",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Buffering. (Orthophosphoric acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #36546 • CAS 7664-38-2 • EC 231-633-2. Chức năng công bố: Buffering. Mô tả kỹ thuật: Orthophosphoric acid.",
    "36546",
    "",
    [
      "CAS 7664-38-2"
    ]
  ],
  [
    "ing-cosing-36555",
    "phytic-acid",
    "Phytic Acid",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Chelating",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Chelating. (cis-1,2,3,5-trans-4,6-Cyclohexanehexol, 1,2,3,4,5,6-hexakis(dihydrogen phosphate)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #36555 • CAS 83-86-3 • EC 201-506-6. Chức năng công bố: Chelating. Mô tả kỹ thuật: cis-1,2,3,5-trans-4,6-Cyclohexanehexol, 1,2,3,4,5,6-hexakis(dihydrogen phosphate).",
    "36555",
    "",
    [
      "fytic acid",
      "CAS 83-86-3"
    ]
  ],
  [
    "ing-cosing-59569",
    "pistacia-lentiscus-gum",
    "Pistacia Lentiscus Gum",
    "Hương liệu / Tạo mùi (CosIng)",
    "Film Forming, Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Film Forming, Fragrance. (Pistacia Lentiscus Gum is a gum obtained from the Mastic, Pistacia lentiscus L., Anacardiaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #59569 • CAS 61789-92-2 • EC 263-098-6. Chức năng công bố: Film Forming, Fragrance. Mô tả kỹ thuật: Pistacia Lentiscus Gum is a gum obtained from the Mastic, Pistacia lentiscus L., Anacardiaceae.",
    "59569",
    "",
    [
      "CAS 61789-92-2"
    ]
  ],
  [
    "ing-cosing-100009",
    "pogostemon-cablin-oil",
    "Pogostemon Cablin Oil",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (Pogostemon Cablin Oil is the volatile oil obtained from the whole plant, Pogostemon cablin).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #100009 • CAS 8014-09-3. Chức năng công bố: Fragrance. Mô tả kỹ thuật: Pogostemon Cablin Oil is the volatile oil obtained from the whole plant, Pogostemon cablin..",
    "100009",
    "",
    [
      "CAS 8014-09-3"
    ]
  ],
  [
    "ing-cosing-80128",
    "poloxamer-124",
    "Poloxamer 124",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Oxirane, methyl-, polymer with oxirane (11;21)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80128 • CAS 9003-11-6. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Oxirane, methyl-, polymer with oxirane (11;21).",
    "80128",
    "",
    [
      "CAS 9003-11-6"
    ]
  ],
  [
    "ing-cosing-80135",
    "poloxamer-188",
    "Poloxamer 188",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Oxirane, methyl-, polymer with oxirane (75;30)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80135 • CAS 9003-11-6. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Oxirane, methyl-, polymer with oxirane (75;30).",
    "80135",
    "",
    [
      "CAS 9003-11-6"
    ]
  ],
  [
    "ing-cosing-80151",
    "poloxamer-338",
    "Poloxamer 338",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Oxirane, methyl-, polymer with oxirane (128;54)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80151 • CAS 9003-11-6. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Oxirane, methyl-, polymer with oxirane (128;54).",
    "80151",
    "",
    [
      "CAS 9003-11-6"
    ]
  ],
  [
    "ing-cosing-36666",
    "poloxamer-407",
    "Poloxamer 407",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Oxirane, methyl-, polymer with oxirane (98;67)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #36666 • CAS 9003-11-6. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Oxirane, methyl-, polymer with oxirane (98;67).",
    "36666",
    "",
    [
      "CAS 9003-11-6"
    ]
  ],
  [
    "ing-cosing-58229",
    "poly-c10-30-alkyl-acrylate",
    "Poly C10-30 Alkyl Acrylate",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Emulsion Stabilising, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Viscosity Controlling. (Polymer of acrylic acid ester and C10-30 alcohol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58229. Chức năng công bố: Emulsion Stabilising, Viscosity Controlling. Mô tả kỹ thuật: Polymer of acrylic acid ester and C10-30 alcohol.",
    "58229",
    "",
    []
  ],
  [
    "ing-cosing-36687",
    "polyacrylamide",
    "Polyacrylamide",
    "Chất tạo kết cấu / Độ đặc (CosIng) [Cấm EU Annex II]",
    "Antistatic, Binding",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antistatic, Binding. (2-Propenamide, homopolymer).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #36687 • CAS 9003-05-8 • EC - • Annex III/66. Chức năng công bố: Antistatic, Binding. Mô tả kỹ thuật: 2-Propenamide, homopolymer.",
    "36687",
    "III/66",
    [
      "CAS 9003-05-8"
    ]
  ],
  [
    "ing-cosing-90636",
    "polyacrylate-crosspolymer-11",
    "Polyacrylate Crosspolymer-11",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Emulsion Stabilising, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Skin Conditioning. (Polyacrylate Crosspolymer-11 is a polymer of methacrylic acid, acryloyl dimethyltaurate and dimethylacrylamide, crosslinked with ppg-3 glyce).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #90636. Chức năng công bố: Emulsion Stabilising, Skin Conditioning. Mô tả kỹ thuật: Polyacrylate Crosspolymer-11 is a polymer of methacrylic acid, acryloyl dimethyltaurate and dimethylacrylamide, crosslinked with ppg-3 glyceryl triacr.",
    "90636",
    "",
    []
  ],
  [
    "ing-cosing-36692",
    "polyaminopropyl-biguanide",
    "Polyaminopropyl Biguanide",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Poly(hexamethylenebiguanide) hydrochloride [1];poly(iminoimidocarbonyl)iminohexamethylene hydrochloride [2];Poly(iminocarbonimidoyliminocarb).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #36692 • CAS 32289-58-0 [1]/27083-27-8 [2]/28757-47-3 [3]/ 133029-32-0 [4] • EC 608-723-9 [1]/608-042-7 [2]/923-111-4 [3]/- [4]. Chức năng công bố: Preservative. Mô tả kỹ thuật: Poly(hexamethylenebiguanide) hydrochloride [1];poly(iminoimidocarbonyl)iminohexamethylene hydrochloride [2];Poly(iminocarbonimidoyliminocarbonimidoyli.",
    "36692",
    "",
    []
  ],
  [
    "ing-cosing-82636",
    "polyester-7",
    "Polyester-7",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Film Forming, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Skin Conditioning. (Polyester-7 is a copolymer of Trimethylolpropane, Adipic Acid, Neopentyl Glycol and Hexanediol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82636 • CAS - • EC -. Chức năng công bố: Film Forming, Skin Conditioning. Mô tả kỹ thuật: Polyester-7 is a copolymer of Trimethylolpropane, Adipic Acid, Neopentyl Glycol and Hexanediol.",
    "82636",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-78649",
    "polyethylene",
    "Polyethylene",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Abrasive, Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Film Forming. (Homopolymer of ethylene monomers).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78649 • CAS 9002-88-4. Chức năng công bố: Abrasive, Film Forming. Mô tả kỹ thuật: Homopolymer of ethylene monomers.",
    "78649",
    "",
    [
      "CAS 9002-88-4"
    ]
  ],
  [
    "ing-cosing-78761",
    "polyglyceryl-10-laurate",
    "Polyglyceryl-10 Laurate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (1,2,3-Propanetriol, homopolymer, dodecanoates (1:1) (10 mol glycerol average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78761 • CAS 34406-66-1 • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: 1,2,3-Propanetriol, homopolymer, dodecanoates (1:1) (10 mol glycerol average molar ratio).",
    "78761",
    "",
    [
      "CAS 34406-66-1"
    ]
  ],
  [
    "ing-cosing-78771",
    "polyglyceryl-10-stearate",
    "Polyglyceryl-10 Stearate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (1,2,3-Propanetriol, homopolymer, octadecanoates (1:1) (10 mol glycerol average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78771 • CAS 79777-30-3 • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: 1,2,3-Propanetriol, homopolymer, octadecanoates (1:1) (10 mol glycerol average molar ratio).",
    "78771",
    "",
    [
      "CAS 79777-30-3"
    ]
  ],
  [
    "ing-cosing-84283",
    "polyglyceryl-2-dipolyhydroxystearate",
    "Polyglyceryl-2 Dipolyhydroxystearate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Octadecanoic acid, 12-hydroxy-, homopolymer, ester with oxybis(propanediol)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84283 • CAS 144470-58-6 • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Octadecanoic acid, 12-hydroxy-, homopolymer, ester with oxybis(propanediol).",
    "84283",
    "",
    [
      "CAS 144470-58-6"
    ]
  ],
  [
    "ing-cosing-78897",
    "polyglyceryl-3-methylglucose-distearate",
    "Polyglyceryl-3 Methylglucose Distearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Methyl-D-glucopyranoside, ethers with 1,2,3-propanetriol homopolymer, octadecanoates (1:1:2) (3 mol glycerol average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78897 • CAS - • EC -. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Methyl-D-glucopyranoside, ethers with 1,2,3-propanetriol homopolymer, octadecanoates (1:1:2) (3 mol glycerol average molar ratio).",
    "78897",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-78911",
    "polyglyceryl-4-laurate",
    "Polyglyceryl-4 Laurate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (1,2,3-Propanetriol, homopolymer, dodecanoates (1:1) (4 mol glycerol average molar ratio)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78911 • CAS 75798-42-4 • EC -. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: 1,2,3-Propanetriol, homopolymer, dodecanoates (1:1) (4 mol glycerol average molar ratio).",
    "78911",
    "",
    [
      "CAS 75798-42-4"
    ]
  ],
  [
    "ing-cosing-88954",
    "polyglyceryl-4-laurate-succinate",
    "Polyglyceryl-4 Laurate/Succinate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Polyglyceryl-4 Laurate/Succinate is the monoester of Polyglycerin-4 and a mixture of lauric and succinic acids).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88954. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Polyglyceryl-4 Laurate/Succinate is the monoester of Polyglycerin-4 and a mixture of lauric and succinic acids..",
    "88954",
    "",
    []
  ],
  [
    "ing-cosing-99586",
    "polyglyceryl-4-olivate",
    "Polyglyceryl-4 Olivate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Emulsion Stabilising, Skin Conditioning - Emollient",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Skin Conditioning - Emollient. (Polyglyceryl-4 Olivate is an ester of Olive Acid and Polyglycerin-4).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #99586. Chức năng công bố: Emulsion Stabilising, Skin Conditioning - Emollient. Mô tả kỹ thuật: Polyglyceryl-4 Olivate is an ester of Olive Acid and Polyglycerin-4..",
    "99586",
    "",
    []
  ],
  [
    "ing-cosing-98908",
    "polyglyceryl-4-olivate-polyricinoleate",
    "Polyglyceryl-4 Olivate/Polyricinoleate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Emulsion Stabilising, Skin Conditioning - Miscellaneous",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Skin Conditioning - Miscellaneous. (Polyglyceryl-4 Olivate/Polyricinoleate is a complex ester formed by the reaction of Polyglycerin-4, Olive Acid and Polyricinoleic Acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #98908. Chức năng công bố: Emulsion Stabilising, Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Polyglyceryl-4 Olivate/Polyricinoleate is a complex ester formed by the reaction of Polyglycerin-4, Olive Acid and Polyricinoleic Acid..",
    "98908",
    "",
    []
  ],
  [
    "ing-cosing-58563",
    "polyglyceryl-6-behenate",
    "Polyglyceryl-6 Behenate",
    "Thành phần điều hòa da (CosIng)",
    "Emulsion Stabilising",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising. (Ester of hexaglycerol and behenic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58563. Chức năng công bố: Emulsion Stabilising. Mô tả kỹ thuật: Ester of hexaglycerol and behenic acid.",
    "58563",
    "",
    []
  ],
  [
    "ing-cosing-58640",
    "polyglyceryl-6-stearate",
    "Polyglyceryl-6 Stearate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (ester of hexaglycerol and stearic acid).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58640 • CAS 95461-65-7. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: ester of hexaglycerol and stearic acid.",
    "58640",
    "",
    [
      "CAS 95461-65-7"
    ]
  ],
  [
    "ing-cosing-91884",
    "polyhydroxybutyrate",
    "Polyhydroxybutyrate",
    "Khoáng chất thấm dầu / Tạo ráo (CosIng)",
    "Abrasive, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Skin Conditioning. (Butanoic acid, 3-hydroxy-, (3R)-, homopolymer).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #91884 • CAS 29435-48-1 ; 26744-04-7 • EC 210-909-6. Chức năng công bố: Abrasive, Skin Conditioning. Mô tả kỹ thuật: Butanoic acid, 3-hydroxy-, (3R)-, homopolymer.",
    "91884",
    "",
    [
      "CAS 29435-48-1 ; 26744-04-7"
    ]
  ],
  [
    "ing-cosing-79007",
    "polyhydroxystearic-acid",
    "Polyhydroxystearic Acid",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (12-Hydroxyoctadecanoic acid, homopolymer).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79007 • CAS 27924-99-8 / 58128-22-6 • EC - / -. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: 12-Hydroxyoctadecanoic acid, homopolymer.",
    "79007",
    "",
    [
      "CAS 27924-99-8 / 58128-22-6"
    ]
  ],
  [
    "ing-cosing-79008",
    "polyisobutene",
    "Polyisobutene",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Binding, Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Film Forming. (Homopolymer of 2-methyl-1 propene).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79008 • CAS 9003-27-4. Chức năng công bố: Binding, Film Forming. Mô tả kỹ thuật: Homopolymer of 2-methyl-1 propene.",
    "79008",
    "",
    [
      "CAS 9003-27-4"
    ]
  ],
  [
    "ing-cosing-79016",
    "polymethyl-methacrylate",
    "Polymethyl Methacrylate",
    "Chất tạo màng bảo vệ bề mặt (CosIng)",
    "Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming. (2-Propenoic acid, 2-methyl-, methyl ester, homopolymer).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79016 • CAS 9011-14-7. Chức năng công bố: Film Forming. Mô tả kỹ thuật: 2-Propenoic acid, 2-methyl-, methyl ester, homopolymer.",
    "79016",
    "",
    [
      "CAS 9011-14-7"
    ]
  ],
  [
    "ing-cosing-79017",
    "polymethylsilsesquioxane",
    "Polymethylsilsesquioxane",
    "Thành phần điều hòa da (CosIng)",
    "Opacifying",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Opacifying. (Polymer formed by hydrolysis and condensation of methyltrimethoxysilane).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79017 • CAS 68554-70-1 • EC -. Chức năng công bố: Opacifying. Mô tả kỹ thuật: Polymer formed by hydrolysis and condensation of methyltrimethoxysilane.",
    "79017",
    "",
    [
      "CAS 68554-70-1"
    ]
  ],
  [
    "ing-cosing-94839",
    "polymethylsilsesquioxane-silica-crosspolymer",
    "Polymethylsilsesquioxane/Silica Crosspolymer",
    "Thành phần điều hòa da (CosIng)",
    "Opacifying",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Opacifying. (Polymethylsilsesquioxane/Silica Crosspolymer is made by reacting an aqueous suspension of Polymethylsilsesquioxane with Sodium Silicate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #94839. Chức năng công bố: Opacifying. Mô tả kỹ thuật: Polymethylsilsesquioxane/Silica Crosspolymer is made by reacting an aqueous suspension of Polymethylsilsesquioxane with Sodium Silicate..",
    "94839",
    "",
    []
  ],
  [
    "ing-cosing-79207",
    "polyquaternium-39",
    "Polyquaternium-39",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Antistatic, Film Forming",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antistatic, Film Forming. (2-Propenamide, polymer with N, N-dimethyl-N-2-propenyl-2-propen-1-aminium chloride and 2-propenoic acid).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #79207 • CAS 25136-75-8 • EC - • Annex III/66. Chức năng công bố: Antistatic, Film Forming. Mô tả kỹ thuật: 2-Propenamide, polymer with N, N-dimethyl-N-2-propenyl-2-propen-1-aminium chloride and 2-propenoic acid.",
    "79207",
    "III/66",
    [
      "CAS 25136-75-8"
    ]
  ],
  [
    "ing-cosing-58832",
    "polyquaternium-53",
    "Polyquaternium-53",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning. (Acrylic acid/acrylamide/methacrylamidopropyltrimonium chloride copolymer).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #58832 • CAS 84647-38-1 • EC - • Annex III/66. Chức năng công bố: Hair Conditioning. Mô tả kỹ thuật: Acrylic acid/acrylamide/methacrylamidopropyltrimonium chloride copolymer.",
    "58832",
    "III/66",
    [
      "CAS 84647-38-1"
    ]
  ],
  [
    "ing-cosing-36882",
    "polyquaternium-7",
    "Polyquaternium-7",
    "Chất tạo màng bảo vệ bề mặt (CosIng) [Cấm EU Annex II]",
    "Antistatic, Film Forming",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antistatic, Film Forming. (Polyquaternium-7 is the polymeric quaternary ammonium salt of acrylamide and dimethyl diallyl ammonium chloride).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/66 (EC 1223/2009).",
    "EU CosIng Ref #36882 • CAS 26590-05-6 • EC - • Annex III/66. Chức năng công bố: Antistatic, Film Forming. Mô tả kỹ thuật: Polyquaternium-7 is the polymeric quaternary ammonium salt of acrylamide and dimethyl diallyl ammonium chloride.",
    "36882",
    "III/66",
    [
      "CAS 26590-05-6"
    ]
  ],
  [
    "ing-cosing-83947",
    "polyquaternium-80",
    "Polyquaternium-80",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Hair Conditioning",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Hair Conditioning. (Polyquaternium-80 is the complex polymer formed by crosslinking Lauryl Glucoside with 1,3-dichloro-2-propanol, followed by quaternization of).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #83947 • CAS - • EC -. Chức năng công bố: Cleansing, Hair Conditioning. Mô tả kỹ thuật: Polyquaternium-80 is the complex polymer formed by crosslinking Lauryl Glucoside with 1,3-dichloro-2-propanol, followed by quaternization of the resid.",
    "83947",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-79220",
    "polysilicone-11",
    "Polysilicone-11",
    "Chất tạo màng bảo vệ bề mặt (CosIng)",
    "Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming. (Cyclosiloxanes, dimethyl, polymers with dimethyl, methyl hydrogen siloxanes and vinyl-group terminated dimethylsiloxanes).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79220 • CAS 63394-02-5 • EC *613-211-3. Chức năng công bố: Film Forming. Mô tả kỹ thuật: Cyclosiloxanes, dimethyl, polymers with dimethyl, methyl hydrogen siloxanes and vinyl-group terminated dimethylsiloxanes.",
    "79220",
    "",
    [
      "CAS 63394-02-5"
    ]
  ],
  [
    "ing-cosing-58850",
    "polysilicone-14",
    "Polysilicone-14",
    "Chất tạo màng bảo vệ bề mặt (CosIng)",
    "Film Forming, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Hair Conditioning. (Protein hydrolysates, silk, N-(2,3-dihydroxypropyl)-, monoether with 3-hydroxypropylsilanetriol, polymer with C6-10-alkylsilanetriol, methyl).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58850 • CAS - • EC -. Chức năng công bố: Film Forming, Hair Conditioning. Mô tả kỹ thuật: Protein hydrolysates, silk, N-(2,3-dihydroxypropyl)-, monoether with 3-hydroxypropylsilanetriol, polymer with C6-10-alkylsilanetriol, methylsilanetrio.",
    "58850",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-79322",
    "polysorbate-61",
    "Polysorbate 61",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Sorbitan, monooctadecanoate, poly(oxy-1,2-ethanediyl) derivs).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #79322 • CAS 9005-67-8. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Sorbitan, monooctadecanoate, poly(oxy-1,2-ethanediyl) derivs..",
    "79322",
    "",
    [
      "CAS 9005-67-8"
    ]
  ],
  [
    "ing-cosing-79330",
    "polyvinyl-alcohol",
    "Polyvinyl Alcohol",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Binding, Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Film Forming. (Ethenol, homopolymer).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79330 • CAS 9002-89-5 / 25213-24-5. Chức năng công bố: Binding, Film Forming. Mô tả kỹ thuật: Ethenol, homopolymer.",
    "79330",
    "",
    [
      "CAS 9002-89-5 / 25213-24-5"
    ]
  ],
  [
    "ing-cosing-59011",
    "pongamia-pinnata-seed-extract",
    "Pongamia Pinnata Seed Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Pongamia Pinnata Seed Extract is an extract of the seeds of Pongamia pinnata (L.), Fabaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59011. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Pongamia Pinnata Seed Extract is an extract of the seeds of Pongamia pinnata (L.), Fabaceae.",
    "59011",
    "",
    []
  ],
  [
    "ing-cosing-59023",
    "portulaca-oleracea-extract",
    "Portulaca Oleracea Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Portulaca Oleracea Extract is an extract of the whole plant of the Purselane, Portulaca oleracea L., Portulacaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59023 • CAS 90083-07-1 • EC 290-201-1. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Portulaca Oleracea Extract is an extract of the whole plant of the Purselane, Portulaca oleracea L., Portulacaceae.",
    "59023",
    "",
    [
      "CAS 90083-07-1"
    ]
  ],
  [
    "ing-cosing-86316",
    "potassium-acrylates-copolymer",
    "Potassium Acrylates Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Binding, Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Film Forming. (Potassium Acrylates Copolymer is the potassium salt of a polymer consisting of acrylic acid, methacrylic acid or one of their simple esters).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86316 • CAS - • EC -. Chức năng công bố: Binding, Film Forming. Mô tả kỹ thuật: Potassium Acrylates Copolymer is the potassium salt of a polymer consisting of acrylic acid, methacrylic acid or one of their simple esters.",
    "86316",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-79512",
    "potassium-cetyl-phosphate",
    "Potassium Cetyl Phosphate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (1-hexadecanol, phosphate, potassium salt).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #79512 • CAS 84861-79-0; 19035-79-1 • EC 284-374-2; 242-768-1. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: 1-hexadecanol, phosphate, potassium salt.",
    "79512",
    "",
    [
      "CAS 84861-79-0; 19035-79-1"
    ]
  ],
  [
    "ing-cosing-79543",
    "potassium-hyaluronate",
    "Potassium Hyaluronate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Hyaluronic acid, potassium salt).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79543 • CAS 31799-91-4. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Hyaluronic acid, potassium salt.",
    "79543",
    "",
    [
      "CAS 31799-91-4"
    ]
  ],
  [
    "ing-cosing-36985",
    "potassium-laurate",
    "Potassium Laurate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Potassium laurate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #36985 • CAS 10124-65-9 • EC 233-344-7. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Potassium laurate.",
    "36985",
    "",
    [
      "CAS 10124-65-9"
    ]
  ],
  [
    "ing-cosing-79722",
    "potassium-phosphate",
    "Potassium Phosphate",
    "Chất điều chỉnh & đệm pH (CosIng)",
    "Buffering",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Buffering. (Potassium dihydrogenorthophosphate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79722 • CAS 7778-77-0 / 16068-46-5 • EC 231-913-4 / 240-213-8. Chức năng công bố: Buffering. Mô tả kỹ thuật: Potassium dihydrogenorthophosphate.",
    "79722",
    "",
    [
      "potassium phosphate, monobasic",
      "CAS 7778-77-0 / 16068-46-5"
    ]
  ],
  [
    "ing-cosing-79928",
    "ppg-17-buteth-17",
    "PPG-17-Buteth-17",
    "Thành phần điều hòa da (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Oxirane, methyl-, polymer with oxirane, monobutyl ether).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79928 • CAS 9038-95-3 / 9065-63-8. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Oxirane, methyl-, polymer with oxirane, monobutyl ether.",
    "79928",
    "",
    [
      "CAS 9038-95-3 / 9065-63-8"
    ]
  ],
  [
    "ing-cosing-80039",
    "ppg-26-buteth-26",
    "PPG-26-Buteth-26",
    "Thành phần điều hòa da (CosIng)",
    "Hair Conditioning, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning. (Oxirane, methyl-, polymer with oxirane, monobutyl ether).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #80039 • CAS 9038-95-3 / 9065-63-8. Chức năng công bố: Hair Conditioning, Skin Conditioning. Mô tả kỹ thuật: Oxirane, methyl-, polymer with oxirane, monobutyl ether.",
    "80039",
    "",
    [
      "CAS 9038-95-3 / 9065-63-8"
    ]
  ],
  [
    "ing-cosing-78589",
    "ppg-5-ceteth-20",
    "PPG-5-Ceteth-20",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Oxirane, methyl-, polymer with oxirane, hexadecyl ether).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #78589 • CAS 9087-53-0 / 37311-01-6. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Oxirane, methyl-, polymer with oxirane, hexadecyl ether.",
    "78589",
    "",
    [
      "CAS 9087-53-0 / 37311-01-6"
    ]
  ],
  [
    "ing-cosing-78668",
    "ppg-8-ceteth-20",
    "PPG-8-Ceteth-20",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Oxirane, methyl-, polymer with oxirane, hexadecyl ether).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #78668 • CAS 9087-53-0 / 37311-01-6. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Oxirane, methyl-, polymer with oxirane, hexadecyl ether.",
    "78668",
    "",
    [
      "CAS 9087-53-0 / 37311-01-6"
    ]
  ],
  [
    "ing-cosing-37260",
    "propane",
    "Propane",
    "Thành phần điều hòa da (CosIng)",
    "Propellant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Propellant. (Propane).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #37260 • CAS 74-98-6 • EC 200-827-9. Chức năng công bố: Propellant. Mô tả kỹ thuật: Propane.",
    "37260",
    "",
    [
      "CAS 74-98-6"
    ]
  ],
  [
    "ing-cosing-86855",
    "propanediol-dicaprylate",
    "Propanediol Dicaprylate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Propanediol Dicaprylate is the organic compound that conforms to the formula).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86855 • CAS 1020852-63-4; 56519-71-2 • EC -. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Propanediol Dicaprylate is the organic compound that conforms to the formula.",
    "86855",
    "",
    [
      "CAS 1020852-63-4; 56519-71-2"
    ]
  ],
  [
    "ing-cosing-86900",
    "propanediol-dicaprylate-caprate",
    "Propanediol Dicaprylate/Caprate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #86900 • CAS - • EC -. Chức năng công bố: Skin Conditioning - Emollient.",
    "86900",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-37268",
    "propylene-carbonate",
    "Propylene Carbonate",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Solvent, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Solvent, Viscosity Controlling. (Propylene carbonate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #37268 • CAS 108-32-7 • EC 203-572-1. Chức năng công bố: Solvent, Viscosity Controlling. Mô tả kỹ thuật: Propylene carbonate.",
    "37268",
    "",
    [
      "CAS 108-32-7"
    ]
  ],
  [
    "ing-cosing-37281",
    "propylene-glycol-dicaprylate",
    "Propylene Glycol Dicaprylate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient, Viscosity Controlling",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient, Viscosity Controlling. (Propylene di(octanoate)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #37281 • CAS 7384-98-7 • EC 230-962-9. Chức năng công bố: Skin Conditioning - Emollient, Viscosity Controlling. Mô tả kỹ thuật: Propylene di(octanoate).",
    "37281",
    "",
    [
      "CAS 7384-98-7"
    ]
  ],
  [
    "ing-cosing-78795",
    "propylene-glycol-dicaprylate-dicaprate",
    "Propylene Glycol Dicaprylate/Dicaprate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (Decanoic acid, mixed diesters with octanoic acid and propylene glycol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78795 • CAS 68583-51-7 / 58748-27-9 / 68988-72-7 • EC 271-516-3. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: Decanoic acid, mixed diesters with octanoic acid and propylene glycol.",
    "78795",
    "",
    []
  ],
  [
    "ing-cosing-83771",
    "propylheptyl-caprylate",
    "Propylheptyl Caprylate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83771 • CAS 868839-23-0 • EC -. Chức năng công bố: Skin Conditioning - Emollient.",
    "83771",
    "",
    [
      "CAS 868839-23-0"
    ]
  ],
  [
    "ing-cosing-78927",
    "prunus-amygdalus-dulcis-oil",
    "Prunus Amygdalus Dulcis Oil",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Prunus Amygdalus Dulcis Oil is the fixed oil obtained from the ripe seed kernel of the Sweet Almond Tree, Prunus amygdalus var. dulcis, Rosa).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78927 • CAS 8007-69-0 / 90320-37-9 • EC - / 291-063-5. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Prunus Amygdalus Dulcis Oil is the fixed oil obtained from the ripe seed kernel of the Sweet Almond Tree, Prunus amygdalus var. dulcis, Rosaceae.",
    "78927",
    "",
    [
      "CAS 8007-69-0 / 90320-37-9"
    ]
  ],
  [
    "ing-cosing-58569",
    "prunus-amygdalus-dulcis-seed-extract",
    "Prunus Amygdalus Dulcis Seed Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Prunus Amygdalus Dulcis Seed Extract is an extract of the seeds of the Sweet Almond Tree, Prunus amygdalus var. dulcis, Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58569 • CAS 90320-37-9 • EC 291-063-5. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Prunus Amygdalus Dulcis Seed Extract is an extract of the seeds of the Sweet Almond Tree, Prunus amygdalus var. dulcis, Rosaceae.",
    "58569",
    "",
    [
      "CAS 90320-37-9"
    ]
  ],
  [
    "ing-cosing-78931",
    "prunus-armeniaca-kernel-oil",
    "Prunus Armeniaca Kernel Oil",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Skin Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (Prunus Armeniaca Kernel Oil is the fixed oil expressed from the kernels of the Apricot, Prunus armeniaca L., Rosaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #78931 • CAS 68650-44-2 / 72869-69-3 • EC 272-046-1 / -. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: Prunus Armeniaca Kernel Oil is the fixed oil expressed from the kernels of the Apricot, Prunus armeniaca L., Rosaceae.",
    "78931",
    "",
    [
      "CAS 68650-44-2 / 72869-69-3"
    ]
  ],
  [
    "ing-cosing-83988",
    "prunus-lannesiana-flower-extract",
    "Prunus Lannesiana Flower Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Prunus Lannesiana Flower Extract is the extract of the flowers of Prunus lannesiana, Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83988 • CAS - • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Prunus Lannesiana Flower Extract is the extract of the flowers of Prunus lannesiana, Rosaceae.",
    "83988",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-58686",
    "pseudoalteromonas-ferment-extract",
    "Pseudoalteromonas Ferment Extract",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Pseudoalteromonas Ferment Extract is an extract of the product obtained by the fermetation of Pseudoalteromonas).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58686. Chức năng công bố: Humectant. Mô tả kỹ thuật: Pseudoalteromonas Ferment Extract is an extract of the product obtained by the fermetation of Pseudoalteromonas.",
    "58686",
    "",
    []
  ],
  [
    "ing-cosing-58766",
    "pullulan",
    "Pullulan",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Binding, Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Film Forming. (Pullulan is a polysaccharide produced from starch by cultivating the yeast, Aureobasidium pullulans).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58766 • CAS 9057-02-7 • EC 232-945-1. Chức năng công bố: Binding, Film Forming. Mô tả kỹ thuật: Pullulan is a polysaccharide produced from starch by cultivating the yeast, Aureobasidium pullulans.",
    "58766",
    "",
    [
      "CAS 9057-02-7"
    ]
  ],
  [
    "ing-cosing-58770",
    "punica-granatum-fruit-extract",
    "Punica Granatum Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Punica Granatum Fruit Extract is an extract of the fruit of the Pomegranate, Punica granatum L., Punicaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58770 • CAS 84961-57-9 • EC 284-646-0. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Punica Granatum Fruit Extract is an extract of the fruit of the Pomegranate, Punica granatum L., Punicaceae.",
    "58770",
    "",
    [
      "CAS 84961-57-9"
    ]
  ],
  [
    "ing-cosing-79129",
    "pvm-ma-copolymer",
    "Pvm/Ma Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Antistatic, Binding",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Binding. (2,5-Furandione, polymer with methoxyethene; copolymer of methyl vinyl ether and maleic anhydride).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79129 • CAS 9011-16-9. Chức năng công bố: Antistatic, Binding. Mô tả kỹ thuật: 2,5-Furandione, polymer with methoxyethene; copolymer of methyl vinyl ether and maleic anhydride.",
    "79129",
    "",
    [
      "CAS 9011-16-9"
    ]
  ],
  [
    "ing-cosing-37388",
    "pyridoxine-hcl",
    "Pyridoxine Hcl",
    "Thành phần điều hòa da (CosIng)",
    "Antistatic, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (3,4-Pyridinedimethanol, 5-hydroxy-6-methyl-, hydrochloride).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #37388 • CAS 58-56-0 / 12001-77-3 • EC 200-386-2 / -. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: 3,4-Pyridinedimethanol, 5-hydroxy-6-methyl-, hydrochloride.",
    "37388",
    "",
    [
      "pyridoxine hydrochloride",
      "CAS 58-56-0 / 12001-77-3"
    ]
  ],
  [
    "ing-cosing-58863",
    "pyrus-malus-fruit-extract",
    "Pyrus Malus Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Pyrus Malus Fruit Extract is an extract of the fruit of the Apple, Pyrus malus L., Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58863 • CAS 85251-63-4 • EC 286-475-7. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Pyrus Malus Fruit Extract is an extract of the fruit of the Apple, Pyrus malus L., Rosaceae.",
    "58863",
    "",
    [
      "CAS 85251-63-4"
    ]
  ],
  [
    "ing-cosing-58864",
    "pyrus-malus-fruit-water",
    "Pyrus Malus Fruit Water",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (Pyrus Malus Fruit Water is an aqueous solution of the steam distillate obtained from the fruit of the Apple, Pyrus malus L., Rosaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #58864 • CAS 85251-63-4 • EC 286-475-7. Chức năng công bố: Fragrance. Mô tả kỹ thuật: Pyrus Malus Fruit Water is an aqueous solution of the steam distillate obtained from the fruit of the Apple, Pyrus malus L., Rosaceae.",
    "58864",
    "",
    [
      "CAS 85251-63-4"
    ]
  ],
  [
    "ing-cosing-58944",
    "quercetin",
    "Quercetin",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (4H-1-Benzopyran-4-one, 2-(3,4-dihydroxyphenyl)-3,5,7-trihydroxy-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58944 • CAS 117-39-5 • EC 204-187-1. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: 4H-1-Benzopyran-4-one, 2-(3,4-dihydroxyphenyl)-3,5,7-trihydroxy-.",
    "58944",
    "",
    [
      "CAS 117-39-5"
    ]
  ],
  [
    "ing-cosing-59042",
    "quillaja-saponaria-bark-extract",
    "Quillaja Saponaria Bark Extract",
    "Hương liệu / Tạo mùi (CosIng)",
    "Anti-Seborrheic, Cleansing",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Cleansing. (Quillaja Saponaria Bark Extract is an extract of the bark of the Panama Bark, Quillaja saponaria, Rosaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #59042 • CAS 68990-67-0 • EC 273-620-4. Chức năng công bố: Anti-Seborrheic, Cleansing. Mô tả kỹ thuật: Quillaja Saponaria Bark Extract is an extract of the bark of the Panama Bark, Quillaja saponaria, Rosaceae.",
    "59042",
    "",
    [
      "CAS 68990-67-0"
    ]
  ],
  [
    "ing-cosing-89729",
    "resveratrol-dimethyl-ether",
    "Resveratrol Dimethyl Ether",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Resveratrol Dimethyl Ether is the organic compound).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89729 • CAS 537-42-8. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Resveratrol Dimethyl Ether is the organic compound.",
    "89729",
    "",
    [
      "CAS 537-42-8"
    ]
  ],
  [
    "ing-cosing-37482",
    "retinyl-palmitate",
    "Retinyl Palmitate",
    "Dẫn xuất Vitamin A / Retinoid",
    "Skin Conditioning, Skin Conditioning - Miscellaneous",
    "retinoid",
    "high",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Miscellaneous. (Retinol, hexadecanoate).",
    "Nhóm hoạt chất mạnh / dễ gây châm chích hoặc khô căng nếu dùng nồng độ cao trên nền da yếu.",
    "EU CosIng Ref #37482 • CAS 79-81-2 • EC 201-228-5. Chức năng công bố: Skin Conditioning, Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Retinol, hexadecanoate.",
    "37482",
    "",
    [
      "CAS 79-81-2"
    ]
  ],
  [
    "ing-cosing-79550",
    "rhamnose",
    "Rhamnose",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Humectant",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Humectant. (6-Deoxy-L-mannose).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #79550 • CAS 3615-41-6 / 10030-85-0 • EC 222-793-4. Chức năng công bố: Fragrance, Humectant. Mô tả kỹ thuật: 6-Deoxy-L-mannose.",
    "79550",
    "",
    [
      "CAS 3615-41-6 / 10030-85-0"
    ]
  ],
  [
    "ing-cosing-89679",
    "rheum-emodi-root-extract",
    "Rheum Emodi Root Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Rheum Emodi Root Extract is the extract of the roots of Rheum emodi).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89679. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Rheum Emodi Root Extract is the extract of the roots of Rheum emodi..",
    "89679",
    "",
    []
  ],
  [
    "ing-cosing-59162",
    "ribes-nigrum-seed-oil",
    "Ribes Nigrum Seed Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (Ribes Nigrum Seed Oil is the fixed oil obtained from the seeds of Black Currant, Ribes nigrum L., Saxifragaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59162 • CAS 68606-81-5 / 97676-19-2 • EC 271-749-0 / -. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: Ribes Nigrum Seed Oil is the fixed oil obtained from the seeds of Black Currant, Ribes nigrum L., Saxifragaceae.",
    "59162",
    "",
    [
      "CAS 68606-81-5 / 97676-19-2"
    ]
  ],
  [
    "ing-cosing-37514",
    "ricinus-communis-seed-oil",
    "Ricinus Communis Seed Oil",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Ricinus Communis Seed Oil is the fixed oil obtained from the seeds of Castor, Ricinus communis, Euphorbiaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #37514 • CAS 8001-79-4 • EC 232-293-8. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Ricinus Communis Seed Oil is the fixed oil obtained from the seeds of Castor, Ricinus communis, Euphorbiaceae.",
    "37514",
    "",
    [
      "castor oil",
      "CAS 8001-79-4"
    ]
  ],
  [
    "ing-cosing-79665",
    "rosa-canina-fruit-extract",
    "Rosa Canina Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Astringent, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Astringent, Skin Conditioning. (Rosa Canina Fruit Extract is an extract of the fruit of the Hip Rose, Rosa canina L., Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79665 • CAS 84696-47-9 • EC 283-652-0. Chức năng công bố: Astringent, Skin Conditioning. Mô tả kỹ thuật: Rosa Canina Fruit Extract is an extract of the fruit of the Hip Rose, Rosa canina L., Rosaceae.",
    "79665",
    "",
    [
      "CAS 84696-47-9"
    ]
  ],
  [
    "ing-cosing-79666",
    "rosa-canina-fruit-oil",
    "Rosa Canina Fruit Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Rosa Canina Fruit Oil is an oil from the Hip Rose, Rosa canina L., Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79666 • CAS 84696-47-9 / 84603-93-0 • EC 283-652-0 / -. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Rosa Canina Fruit Oil is an oil from the Hip Rose, Rosa canina L., Rosaceae.",
    "79666",
    "",
    [
      "CAS 84696-47-9 / 84603-93-0"
    ]
  ],
  [
    "ing-cosing-79760",
    "rosa-damascena-flower-oil",
    "Rosa Damascena Flower Oil",
    "Tinh dầu thơm thực vật (CosIng)",
    "Fragrance, Skin Conditioning",
    "essential_oil",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (Rosa Damascena Flower Oil is the volatile oil obtained from the flowers of the Damask Rose, Rosa damascena, Rosaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #79760 • CAS 90106-38-0 / 8007-01-0 • EC 290-260-3. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: Rosa Damascena Flower Oil is the volatile oil obtained from the flowers of the Damask Rose, Rosa damascena, Rosaceae.",
    "79760",
    "",
    [
      "CAS 90106-38-0 / 8007-01-0"
    ]
  ],
  [
    "ing-cosing-59340",
    "rosa-damascena-flower-water",
    "Rosa Damascena Flower Water",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Skin Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (Rosa Damascena Flower water is an aqueous solution of the steam of the distillate obtained from the flowers of the Damask Rose, Rosa damasce).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #59340 • CAS 90106-38-0 • EC 290-260-3. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: Rosa Damascena Flower water is an aqueous solution of the steam of the distillate obtained from the flowers of the Damask Rose, Rosa damascena, Rosace.",
    "59340",
    "",
    [
      "CAS 90106-38-0"
    ]
  ],
  [
    "ing-cosing-59354",
    "rosa-roxburghii-fruit-extract",
    "Rosa Roxburghii Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Tonic",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Tonic. (Rosa Roxburghii Fruit Extract is an extract of the fruit of the Rose, Rosa roxburghii, Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59354 • CAS 223748-27-4 • EC -. Chức năng công bố: Tonic. Mô tả kỹ thuật: Rosa Roxburghii Fruit Extract is an extract of the fruit of the Rose, Rosa roxburghii, Rosaceae.",
    "59354",
    "",
    [
      "CAS 223748-27-4"
    ]
  ],
  [
    "ing-cosing-79866",
    "rosmarinus-officinalis-leaf-oil",
    "Rosmarinus Officinalis Leaf Oil",
    "Tinh dầu thơm thực vật (CosIng)",
    "Fragrance, Skin Conditioning",
    "essential_oil",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (Rosmarinus Officinalis Leaf Oil is the essential oil obtained from the flowering tops and leaves of the Rosemary, Rosmarinus officinalis L.,).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #79866 • CAS 84604-14-8 / 8000-25-7 • EC 283-291-9. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: Rosmarinus Officinalis Leaf Oil is the essential oil obtained from the flowering tops and leaves of the Rosemary, Rosmarinus officinalis L., Lamiaceae.",
    "79866",
    "",
    [
      "CAS 84604-14-8 / 8000-25-7"
    ]
  ],
  [
    "ing-cosing-37552",
    "rubus-idaeus-leaf-extract",
    "Rubus Idaeus Leaf Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Rubus Idaeus Leaf Extract is an extract of the leaves of the Raspberry, Rubus idaeus L., Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #37552 • CAS 84929-76-0 • EC 284-554-0. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Rubus Idaeus Leaf Extract is an extract of the leaves of the Raspberry, Rubus idaeus L., Rosaceae.",
    "37552",
    "",
    [
      "CAS 84929-76-0"
    ]
  ],
  [
    "ing-cosing-59449",
    "rubus-idaeus-seed-oil",
    "Rubus Idaeus Seed Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (Rubus Idaeus Seed Oil is the fixed oil obtained from the seeds of the Raspberry, Rubus idaeus L., Rosaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59449 • CAS 84929-76-0 • EC 284-554-0. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: Rubus Idaeus Seed Oil is the fixed oil obtained from the seeds of the Raspberry, Rubus idaeus L., Rosaceae.",
    "59449",
    "",
    [
      "CAS 84929-76-0"
    ]
  ],
  [
    "ing-cosing-79971",
    "saccharide-isomerate",
    "Saccharide Isomerate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Saccharides, isomerised).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79971 • CAS 100843-69-4. Chức năng công bố: Humectant. Mô tả kỹ thuật: Saccharides, isomerised.",
    "79971",
    "",
    [
      "CAS 100843-69-4"
    ]
  ],
  [
    "ing-cosing-37570",
    "saccharomyces-ferment",
    "Saccharomyces Ferment",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Saccharomyces Ferment is obtained by the fermentation of Saccharomyces).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #37570. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Saccharomyces Ferment is obtained by the fermentation of Saccharomyces.",
    "37570",
    "",
    []
  ],
  [
    "ing-cosing-59530",
    "saccharomyces-lysate",
    "Saccharomyces Lysate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Saccharomyces Lysate is the end product of the controlled lysis of various species of Saccharomyces).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59530. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Saccharomyces Lysate is the end product of the controlled lysis of various species of Saccharomyces.",
    "59530",
    "",
    []
  ],
  [
    "ing-cosing-80068",
    "salicornia-herbacea-extract",
    "Salicornia Herbacea Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Salicornia Herbacea Extract is an extract of the Jointed Glasswort, Salicornia herbacea L., Chenopodiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #80068 • CAS 91845-47-5 • EC 295-221-4. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Salicornia Herbacea Extract is an extract of the Jointed Glasswort, Salicornia herbacea L., Chenopodiaceae.",
    "80068",
    "",
    [
      "CAS 91845-47-5"
    ]
  ],
  [
    "ing-cosing-59639",
    "salicyloyl-phytosphingosine",
    "Salicyloyl Phytosphingosine",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. ((2S, 3S, 4R)-2-(2-Hydroxybenzamido-1,3,4-octadecanetriol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59639. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: (2S, 3S, 4R)-2-(2-Hydroxybenzamido-1,3,4-octadecanetriol.",
    "59639",
    "",
    []
  ],
  [
    "ing-cosing-59641",
    "salix-alba-bark-water",
    "Salix Alba Bark Water",
    "Hoạt chất làm dịu da (CosIng)",
    "Astringent, Skin Conditioning",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Astringent, Skin Conditioning. (Salix Alba Bark Water is an aqueous solution containing volatile oils obtained by the distillation of the bark of the White Willow, Salix al).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59641 • CAS 84082-82-6 • EC 282-029-0. Chức năng công bố: Astringent, Skin Conditioning. Mô tả kỹ thuật: Salix Alba Bark Water is an aqueous solution containing volatile oils obtained by the distillation of the bark of the White Willow, Salix alba L., sal.",
    "59641",
    "",
    [
      "CAS 84082-82-6"
    ]
  ],
  [
    "ing-cosing-80204",
    "salvia-sclarea-oil",
    "Salvia Sclarea Oil",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Tonic",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Tonic. (Salvia Sclarea Oil is a volatile oil obtained from the Clary Sage, Salvia sclarea L., Lamiaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80204 • CAS 8016-63-5 / 84775-83-7 • EC - / 283-911-8. Chức năng công bố: Fragrance, Tonic. Mô tả kỹ thuật: Salvia Sclarea Oil is a volatile oil obtained from the Clary Sage, Salvia sclarea L., Lamiaceae.",
    "80204",
    "",
    [
      "CAS 8016-63-5 / 84775-83-7"
    ]
  ],
  [
    "ing-cosing-37630",
    "sarcosine",
    "Sarcosine",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Glycine, N-methyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #37630 • CAS 107-97-1 • EC 203-538-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Glycine, N-methyl-.",
    "37630",
    "",
    [
      "CAS 107-97-1"
    ]
  ],
  [
    "ing-cosing-58399",
    "sclerocarya-birrea-seed-oil",
    "Sclerocarya Birrea Seed Oil",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Hair Conditioning, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Humectant. (Sclerocarya Birrea Seed Oil is the oil expressed from the seeds of the Sclerocarya birrea, Anacardiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58399. Chức năng công bố: Hair Conditioning, Humectant. Mô tả kỹ thuật: Sclerocarya Birrea Seed Oil is the oil expressed from the seeds of the Sclerocarya birrea, Anacardiaceae.",
    "58399",
    "",
    []
  ],
  [
    "ing-cosing-58402",
    "scutellaria-baicalensis-root-extract",
    "Scutellaria Baicalensis Root Extract",
    "Hoạt chất làm dịu da (CosIng)",
    "Astringent, Humectant",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Astringent, Humectant. (Scutellaria Baicalensis Root Extract is an extract of the roots of the Scutellaria baicalensis, Lamiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58402 • CAS 94279-99-9 • EC 304-845-9. Chức năng công bố: Astringent, Humectant. Mô tả kỹ thuật: Scutellaria Baicalensis Root Extract is an extract of the roots of the Scutellaria baicalensis, Lamiaceae.",
    "58402",
    "",
    [
      "CAS 94279-99-9"
    ]
  ],
  [
    "ing-cosing-92613",
    "sea-silt",
    "Sea Silt",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Maris Limus).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #92613. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Maris Limus.",
    "92613",
    "",
    []
  ],
  [
    "ing-cosing-92544",
    "sea-water",
    "Sea Water",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Solvent",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Solvent. (Maris Aqua (EU)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #92544. Chức năng công bố: Humectant, Solvent. Mô tả kỹ thuật: Maris Aqua (EU).",
    "92544",
    "",
    []
  ],
  [
    "ing-cosing-58424",
    "serenoa-serrulata-fruit-extract",
    "Serenoa Serrulata Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Serenoa Serrulata Fruit Extract is an extract of the fruit of the Saw Palm, Serenoa Serrulata, Palmaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58424 • CAS 84604-15-9 • EC 283-292-4. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Serenoa Serrulata Fruit Extract is an extract of the fruit of the Saw Palm, Serenoa Serrulata, Palmaceae.",
    "58424",
    "",
    [
      "CAS 84604-15-9"
    ]
  ],
  [
    "ing-cosing-37660",
    "serine",
    "Serine",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antistatic, Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antistatic, Fragrance. (2-Amino-3-hydroxypropanoic acid).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #37660 • CAS 302-84-1 / 56-45-1 • EC 206-130-6 / 200-274-3. Chức năng công bố: Antistatic, Fragrance. Mô tả kỹ thuật: 2-Amino-3-hydroxypropanoic acid.",
    "37660",
    "",
    [
      "CAS 302-84-1 / 56-45-1"
    ]
  ],
  [
    "ing-cosing-78835",
    "sesamum-indicum-seed-oil",
    "Sesamum Indicum Seed Oil",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Hair Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Hair Conditioning. (Sesamum Indicum Seed Oil is the oil obtained from the seed of the Sesame, Sesamum indicum L., Pedaliaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #78835 • CAS 8008-74-0 • EC 232-370-6. Chức năng công bố: Fragrance, Hair Conditioning. Mô tả kỹ thuật: Sesamum Indicum Seed Oil is the oil obtained from the seed of the Sesame, Sesamum indicum L., Pedaliaceae.",
    "78835",
    "",
    [
      "CAS 8008-74-0"
    ]
  ],
  [
    "ing-cosing-58512",
    "shorea-robusta-seed-butter",
    "Shorea Robusta Seed Butter",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Shorea Robusta Seed Butter is a fat obtained from the seeds of the Shorea robusta, Dipterocarpaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58512 • CAS 225234-08-2 • EC -. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Shorea Robusta Seed Butter is a fat obtained from the seeds of the Shorea robusta, Dipterocarpaceae.",
    "58512",
    "",
    [
      "CAS 225234-08-2"
    ]
  ],
  [
    "ing-cosing-58513",
    "shorea-stenoptera-seed-butter",
    "Shorea Stenoptera Seed Butter",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Shorea Stenoptera Seed Extract is a fat obtained from the seeds of the Shorea stenoptera, Dipterocarpaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58513 • CAS 91770-65-9 • EC 294-851-7. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Shorea Stenoptera Seed Extract is a fat obtained from the seeds of the Shorea stenoptera, Dipterocarpaceae.",
    "58513",
    "",
    [
      "CAS 91770-65-9"
    ]
  ],
  [
    "ing-cosing-37678",
    "silanetriol",
    "Silanetriol",
    "Thành phần điều hòa da (CosIng)",
    "Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning. (Methylsilanetriol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #37678 • CAS 2445-53-6 • EC 219-489-9. Chức năng công bố: Hair Conditioning. Mô tả kỹ thuật: Methylsilanetriol.",
    "37678",
    "",
    [
      "CAS 2445-53-6"
    ]
  ],
  [
    "ing-cosing-78847",
    "silica-silylate",
    "Silica Silylate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Anticaking, Antifoaming",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Anticaking, Antifoaming. (Amorphous silica, reaction products with trimethylsilane).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78847. Chức năng công bố: Anticaking, Antifoaming. Mô tả kỹ thuật: Amorphous silica, reaction products with trimethylsilane.",
    "78847",
    "",
    []
  ],
  [
    "ing-cosing-37708",
    "silybum-marianum-extract",
    "Silybum Marianum Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Silybum Marianum Extract is an extract of the seeds and leaves of the Lady's Thistle, Silybum marianum (L.), Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #37708 • CAS 84604-20-6 • EC 283-298-7. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Silybum Marianum Extract is an extract of the seeds and leaves of the Lady's Thistle, Silybum marianum (L.), Asteraceae.",
    "37708",
    "",
    [
      "CAS 84604-20-6"
    ]
  ],
  [
    "ing-cosing-37709",
    "silybum-marianum-fruit-extract",
    "Silybum Marianum Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Silybum Marianum Fruit Extract is an extract of the fruit of the Lady's Thistle, Silybum marianum (L.), Asteraceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #37709 • CAS 84604-20-6 • EC 283-298-7. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Silybum Marianum Fruit Extract is an extract of the fruit of the Lady's Thistle, Silybum marianum (L.), Asteraceae.",
    "37709",
    "",
    [
      "CAS 84604-20-6"
    ]
  ],
  [
    "ing-cosing-85127",
    "sodium-acrylate-sodium-acryloyldimethyl-taurate-copolymer",
    "Sodium Acrylate/Sodium Acryloyldimethyl Taurate Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Anticaking, Emulsion Stabilising",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anticaking, Emulsion Stabilising. (Sodium Acrylate/Sodium Acryloyldimethyl Taurate Copolymer is a copolymer of sodium acrylate and sodium acryloyldimethyl taurate monomers).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85127 • CAS - • EC -. Chức năng công bố: Anticaking, Emulsion Stabilising. Mô tả kỹ thuật: Sodium Acrylate/Sodium Acryloyldimethyl Taurate Copolymer is a copolymer of sodium acrylate and sodium acryloyldimethyl taurate monomers.",
    "85127",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-79031",
    "sodium-acrylates-copolymer",
    "Sodium Acrylates Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Binding, Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Film Forming. (Sodium Acrylates Copolymer is the sodium salt of a polymer consisting of acrylic acid, methacrylic acid or one of their simple esters).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79031 • CAS - • EC -. Chức năng công bố: Binding, Film Forming. Mô tả kỹ thuật: Sodium Acrylates Copolymer is the sodium salt of a polymer consisting of acrylic acid, methacrylic acid or one of their simple esters.",
    "79031",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-87403",
    "sodium-acrylates-crosspolymer-2",
    "Sodium Acrylates Crosspolymer-2",
    "Khoáng chất thấm dầu / Tạo ráo (CosIng)",
    "Absorbent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent. (Sodium Acrylates Crosspolymer-2 is the sodium salt of a copolymer of acrylic acid, methacrylic acid or one or more of its simple esters cros).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #87403 • CAS - • EC -. Chức năng công bố: Absorbent. Mô tả kỹ thuật: Sodium Acrylates Crosspolymer-2 is the sodium salt of a copolymer of acrylic acid, methacrylic acid or one or more of its simple esters crosslinked wi.",
    "87403",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-88914",
    "sodium-acrylates-beheneth-25-methacrylate-crosspolymer",
    "Sodium Acrylates/Beheneth-25 Methacrylate Crosspolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Skin Conditioning, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Viscosity Controlling. (Sodium Acrylates/Beheneth-25 Methacrylate Crosspolymer is the sodium salt of a copolymer of acrylic acid, methacrylic acid or one or more of).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #88914. Chức năng công bố: Skin Conditioning, Viscosity Controlling. Mô tả kỹ thuật: Sodium Acrylates/Beheneth-25 Methacrylate Crosspolymer is the sodium salt of a copolymer of acrylic acid, methacrylic acid or one or more of its simpl.",
    "88914",
    "",
    []
  ],
  [
    "ing-cosing-82817",
    "sodium-anisate",
    "Sodium Anisate",
    "Hương liệu / Tạo mùi (CosIng)",
    "Antimicrobial, Flavouring",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Flavouring. (Sodium anisate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #82817 • CAS 536-45-8 • EC 208-634-1. Chức năng công bố: Antimicrobial, Flavouring. Mô tả kỹ thuật: Sodium anisate.",
    "82817",
    "",
    [
      "CAS 536-45-8"
    ]
  ],
  [
    "ing-cosing-58719",
    "sodium-ascorbyl-phosphate",
    "Sodium Ascorbyl Phosphate",
    "Chống oxy hóa / Dẫn xuất Vitamin C",
    "Antioxidant",
    "vitamin_c",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (L-Ascorbic acid, 2-(dihydrogen phosphate), trisodium salt).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58719 • CAS 66170-10-3 • EC 425-180-1. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: L-Ascorbic acid, 2-(dihydrogen phosphate), trisodium salt.",
    "58719",
    "",
    [
      "CAS 66170-10-3"
    ]
  ],
  [
    "ing-cosing-37740",
    "sodium-bisulfite",
    "Sodium Bisulfite",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Antioxidant, Hair Waving Or Straightening",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Hair Waving Or Straightening. (Sodium hydrogensulphite).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/99 V/9 (EC 1223/2009).",
    "EU CosIng Ref #37740 • CAS 7631-90-5 • EC 231-548-0 • Annex III/99 V/9. Chức năng công bố: Antioxidant, Hair Waving Or Straightening. Mô tả kỹ thuật: Sodium hydrogensulphite.",
    "37740",
    "III/99 V/9",
    [
      "CAS 7631-90-5"
    ]
  ],
  [
    "ing-cosing-37771",
    "sodium-c14-16-olefin-sulfonate",
    "Sodium C14-16 Olefin Sulfonate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Foaming",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Foaming. (Sulfonic acids, C14-16-alkane hydroxy and C14-16-alkene, sodium salts).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #37771 • CAS 68439-57-6 • EC 270-407-8/931-534-0. Chức năng công bố: Cleansing, Foaming. Mô tả kỹ thuật: Sulfonic acids, C14-16-alkane hydroxy and C14-16-alkene, sodium salts.",
    "37771",
    "",
    [
      "CAS 68439-57-6"
    ]
  ],
  [
    "ing-cosing-79264",
    "sodium-carbomer",
    "Sodium Carbomer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Emulsion Stabilising, Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Film Forming. (2-Propenoic acid, polymer with 2,2-bis(hydroxymethyl)propane-1,3-diol 2-propenyl ether, sodium salts).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79264 • CAS 73298-57-4. Chức năng công bố: Emulsion Stabilising, Film Forming. Mô tả kỹ thuật: 2-Propenoic acid, polymer with 2,2-bis(hydroxymethyl)propane-1,3-diol 2-propenyl ether, sodium salts.",
    "79264",
    "",
    [
      "CAS 73298-57-4"
    ]
  ],
  [
    "ing-cosing-37808",
    "sodium-cetearyl-sulfate",
    "Sodium Cetearyl Sulfate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Foaming",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Foaming. (Sulfuric acid, mixed cetyl and stearyl esters, sodium salts).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #37808 • CAS 59186-41-3. Chức năng công bố: Cleansing, Foaming. Mô tả kỹ thuật: Sulfuric acid, mixed cetyl and stearyl esters, sodium salts.",
    "37808",
    "",
    [
      "CAS 59186-41-3"
    ]
  ],
  [
    "ing-cosing-91603",
    "sodium-cholate",
    "Sodium Cholate",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Protecting. (Cholan-24-oic acid, 3,7,12-trihydroxy-, sodium salt (1:1), (3.\\a.,5.\\b.,7.\\a.,12.\\a.)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #91603 • CAS 361-09-1. Chức năng công bố: Skin Conditioning, Skin Protecting. Mô tả kỹ thuật: Cholan-24-oic acid, 3,7,12-trihydroxy-, sodium salt (1:1), (3.\\a.,5.\\b.,7.\\a.,12.\\a.)-.",
    "91603",
    "",
    [
      "CAS 361-09-1"
    ]
  ],
  [
    "ing-cosing-79286",
    "sodium-chondroitin-sulfate",
    "Sodium Chondroitin Sulfate",
    "Thành phần điều hòa da (CosIng)",
    "Antistatic, Hair Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Hair Conditioning. (Chondroitin, hydrogen sulfate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79286 • CAS 9007-28-7 / 9082-07-9 • EC 232-696-9. Chức năng công bố: Antistatic, Hair Conditioning. Mô tả kỹ thuật: Chondroitin, hydrogen sulfate.",
    "79286",
    "",
    [
      "CAS 9007-28-7 / 9082-07-9"
    ]
  ],
  [
    "ing-cosing-79366",
    "sodium-cocoamphoacetate",
    "Sodium Cocoamphoacetate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Foaming",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Foaming. (Glycine, N-(2-aminoethyl)-N-(2-hydroxyethyl)-, N-coco-acyl derivatives, monosodium salts).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #79366 • CAS 90387-76-1 • EC 291-352-6/931-291-0. Chức năng công bố: Cleansing, Foaming. Mô tả kỹ thuật: Glycine, N-(2-aminoethyl)-N-(2-hydroxyethyl)-, N-coco-acyl derivatives, monosodium salts.",
    "79366",
    "",
    [
      "CAS 90387-76-1"
    ]
  ],
  [
    "ing-cosing-79385",
    "sodium-cocoyl-sarcosinate",
    "Sodium Cocoyl Sarcosinate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Hair Conditioning",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Hair Conditioning. (Glycine, N-methyl-, N-coco acyl derivs., sodium salts).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #79385 • CAS 61791-59-1 • EC 263-193-2. Chức năng công bố: Cleansing, Hair Conditioning. Mô tả kỹ thuật: Glycine, N-methyl-, N-coco acyl derivs., sodium salts.",
    "79385",
    "",
    [
      "CAS 61791-59-1"
    ]
  ],
  [
    "ing-cosing-37868",
    "sodium-ethylparaben",
    "Sodium Ethylparaben",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Sodium 4-ethoxycarbonylphenoxide).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/12 của EU CosIng.",
    "EU CosIng Ref #37868 • CAS 35285-68-8 • EC 252-487-6 • Annex V/12. Chức năng công bố: Preservative. Mô tả kỹ thuật: Sodium 4-ethoxycarbonylphenoxide.",
    "37868",
    "V/12",
    [
      "CAS 35285-68-8"
    ]
  ],
  [
    "ing-cosing-79485",
    "sodium-gluconate",
    "Sodium Gluconate",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Chelating, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Chelating, Skin Conditioning. (Sodium gluconate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79485 • CAS 527-07-1 / 14906-97-9 • EC 208-407-7 / 238-976-7. Chức năng công bố: Chelating, Skin Conditioning. Mô tả kỹ thuật: Sodium gluconate.",
    "79485",
    "",
    [
      "CAS 527-07-1 / 14906-97-9"
    ]
  ],
  [
    "ing-cosing-59079",
    "sodium-glycolate",
    "Sodium Glycolate",
    "Chất điều chỉnh & đệm pH (CosIng)",
    "Buffering",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Buffering. (Glycolic acid, monosodium salt).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59079 • CAS 2836-32-0 • EC 220-624-9. Chức năng công bố: Buffering. Mô tả kỹ thuật: Glycolic acid, monosodium salt.",
    "59079",
    "",
    [
      "CAS 2836-32-0"
    ]
  ],
  [
    "ing-cosing-79492",
    "sodium-heparin",
    "Sodium Heparin",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Heparin, sodium salt).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79492 • CAS 9041-08-1. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Heparin, sodium salt.",
    "79492",
    "",
    [
      "CAS 9041-08-1"
    ]
  ],
  [
    "ing-cosing-79558",
    "sodium-hyaluronate-dimethylsilanol",
    "Sodium Hyaluronate Dimethylsilanol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Hyaluronic acid, sodium salt, compd. with dimethylsilanediol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79558 • CAS 108775-04-8. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Hyaluronic acid, sodium salt, compd. with dimethylsilanediol.",
    "79558",
    "",
    [
      "CAS 108775-04-8"
    ]
  ],
  [
    "ing-cosing-87482",
    "sodium-hydrolyzed-potato-starch-dodecenylsuccinate",
    "Sodium Hydrolyzed Potato Starch Dodecenylsuccinate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Foam Boosting",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Foam Boosting. (Sodium Hydrolyzed Potato Starch Dodecenylsuccinate is the sodium salt of the product obtained by the reaction of Dextrin with dodecenylsucci).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #87482. Chức năng công bố: Surfactant - Cleansing, Surfactant - Foam Boosting. Mô tả kỹ thuật: Sodium Hydrolyzed Potato Starch Dodecenylsuccinate is the sodium salt of the product obtained by the reaction of Dextrin with dodecenylsuccinic anhydr.",
    "87482",
    "",
    []
  ],
  [
    "ing-cosing-79577",
    "sodium-lactate",
    "Sodium Lactate",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Buffering, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Buffering, Humectant. (Sodium lactate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79577 • CAS 72-17-3 / 867-56-1 • EC 200-772-0 / 212-762-3. Chức năng công bố: Buffering, Humectant. Mô tả kỹ thuật: Sodium lactate.",
    "79577",
    "",
    [
      "CAS 72-17-3 / 867-56-1"
    ]
  ],
  [
    "ing-cosing-37938",
    "sodium-lauroyl-lactylate",
    "Sodium Lauroyl Lactylate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Sodium 2-(1-carboxylatoethoxy)-1-methyl-2-oxoethyl laurate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #37938 • CAS 13557-75-0 • EC 236-942-6. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Sodium 2-(1-carboxylatoethoxy)-1-methyl-2-oxoethyl laurate.",
    "37938",
    "",
    [
      "CAS 13557-75-0"
    ]
  ],
  [
    "ing-cosing-37956",
    "sodium-metabisulfite",
    "Sodium Metabisulfite",
    "Chất bảo quản mỹ phẩm (CosIng) [Cấm EU Annex II]",
    "Antioxidant, Preservative",
    "preservative",
    "high",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Preservative. (Disodium disulphite).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/99 V/9 (EC 1223/2009).",
    "EU CosIng Ref #37956 • CAS 7681-57-4 / 7757-74-6 • EC 231-673-0 / - • Annex III/99 V/9. Chức năng công bố: Antioxidant, Preservative. Mô tả kỹ thuật: Disodium disulphite.",
    "37956",
    "III/99 V/9",
    [
      "CAS 7681-57-4 / 7757-74-6"
    ]
  ],
  [
    "ing-cosing-37968",
    "sodium-methylparaben",
    "Sodium Methylparaben",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Sodium 4-(methoxycarbonyl)phenolate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/12 của EU CosIng.",
    "EU CosIng Ref #37968 • CAS 5026-62-0 • EC 225-714-1 • Annex V/12. Chức năng công bố: Preservative. Mô tả kỹ thuật: Sodium 4-(methoxycarbonyl)phenolate.",
    "37968",
    "V/12",
    [
      "methylparaben sodium",
      "CAS 5026-62-0"
    ]
  ],
  [
    "ing-cosing-38030",
    "sodium-phosphate",
    "Sodium Phosphate",
    "Chất điều chỉnh & đệm pH (CosIng)",
    "Anti-Seborrheic, Buffering",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Buffering. (Sodium dihydrogenorthophosphate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38030 • CAS 13472-35-0 (dihydrate)/ 7558-80-7 / 7632-05-5 • EC - /231-449-2 / 231-558-5. Chức năng công bố: Anti-Seborrheic, Buffering. Mô tả kỹ thuật: Sodium dihydrogenorthophosphate.",
    "38030",
    "",
    [
      "sodium phosphate, monobasic"
    ]
  ],
  [
    "ing-cosing-79995",
    "sodium-phytate",
    "Sodium Phytate",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Chelating, Oral Care",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Chelating, Oral Care. (Myo-Inositol, hexakis(dihydrogen phosphate), sodium salt).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79995 • CAS 14306-25-3 / 34367-89-0 • EC 238-242-6. Chức năng công bố: Chelating, Oral Care. Mô tả kỹ thuật: Myo-Inositol, hexakis(dihydrogen phosphate), sodium salt.",
    "79995",
    "",
    [
      "CAS 14306-25-3 / 34367-89-0"
    ]
  ],
  [
    "ing-cosing-79998",
    "sodium-polyacrylate-starch",
    "Sodium Polyacrylate Starch",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Absorbent, Binding",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Absorbent, Binding. (2-Propenoic acid, sodium salt, homopolymer, polymer with starch (graft)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79998. Chức năng công bố: Absorbent, Binding. Mô tả kỹ thuật: 2-Propenoic acid, sodium salt, homopolymer, polymer with starch (graft).",
    "79998",
    "",
    []
  ],
  [
    "ing-cosing-59549",
    "sodium-polyacryloyldimethyl-taurate",
    "Sodium Polyacryloyldimethyl Taurate",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Emulsion Stabilising, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Viscosity Controlling. (2,2-Dimethyl-2-(2'-propenamido)ethanesulfonic acid, sodium salt, homopolymer).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59549. Chức năng công bố: Emulsion Stabilising, Viscosity Controlling. Mô tả kỹ thuật: 2,2-Dimethyl-2-(2'-propenamido)ethanesulfonic acid, sodium salt, homopolymer.",
    "59549",
    "",
    []
  ],
  [
    "ing-cosing-38044",
    "sodium-propylparaben",
    "Sodium Propylparaben",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Preservative. (Sodium 4-propoxycarbonylphenoxide).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/12 của EU CosIng.",
    "EU CosIng Ref #38044 • CAS 35285-69-9 • EC 252-488-1 • Annex V/12. Chức năng công bố: Preservative. Mô tả kỹ thuật: Sodium 4-propoxycarbonylphenoxide.",
    "38044",
    "V/12",
    [
      "propylparaben sodium",
      "CAS 35285-69-9"
    ]
  ],
  [
    "ing-cosing-38052",
    "sodium-salicylate",
    "Sodium Salicylate",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Denaturant, Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Denaturant, Preservative. (Sodium salicylate).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/3 của EU CosIng.",
    "EU CosIng Ref #38052 • CAS 54-21-7 • EC 200-198-0 • Annex V/3. Chức năng công bố: Denaturant, Preservative. Mô tả kỹ thuật: Sodium salicylate.",
    "38052",
    "V/3",
    [
      "CAS 54-21-7"
    ]
  ],
  [
    "ing-cosing-80093",
    "sodium-stearoyl-glutamate",
    "Sodium Stearoyl Glutamate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Hair Conditioning",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Hair Conditioning. (Sodium hydrogen N-(1-oxooctadecyl)-L-glutamate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80093 • CAS 38517-23-6 / 79811-24-8 • EC 253-980-9. Chức năng công bố: Cleansing, Hair Conditioning. Mô tả kỹ thuật: Sodium hydrogen N-(1-oxooctadecyl)-L-glutamate.",
    "80093",
    "",
    [
      "CAS 38517-23-6 / 79811-24-8"
    ]
  ],
  [
    "ing-cosing-80101",
    "sodium-stearoyl-lactylate",
    "Sodium Stearoyl Lactylate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Sodium 2-stearoyllactate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #80101 • CAS 25383-99-7 / 18200-72-1 • EC 246-929-7 / 242-090-6. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Sodium 2-stearoyllactate.",
    "80101",
    "",
    [
      "CAS 25383-99-7 / 18200-72-1"
    ]
  ],
  [
    "ing-cosing-38093",
    "sodium-sulfate",
    "Sodium Sulfate",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Bulking, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Bulking, Viscosity Controlling. (Sodium sulphate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38093 • CAS 7727-73-3 / 7757-82-6 • EC / 231-820-9. Chức năng công bố: Bulking, Viscosity Controlling. Mô tả kỹ thuật: Sodium sulphate.",
    "38093",
    "",
    [
      "CAS 7727-73-3 / 7757-82-6"
    ]
  ],
  [
    "ing-cosing-38103",
    "sodium-thiosulfate",
    "Sodium Thiosulfate",
    "Thành phần điều hòa da (CosIng)",
    "Reducing",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Reducing. (Sodium thiosulphate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38103 • CAS 7772-98-7 / 10102-17-7 • EC 231-867-5 / -. Chức năng công bố: Reducing. Mô tả kỹ thuật: Sodium thiosulphate.",
    "38103",
    "",
    [
      "CAS 7772-98-7 / 10102-17-7"
    ]
  ],
  [
    "ing-cosing-58217",
    "solanum-melongena-fruit-extract",
    "Solanum Melongena Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Solanum Melogena Fruit Extract is an extract of the fruit of the Eggplant, Solanum melongena L., Solanaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58217 • CAS 84012-19-1 • EC 281-665-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Solanum Melogena Fruit Extract is an extract of the fruit of the Eggplant, Solanum melongena L., Solanaceae.",
    "58217",
    "",
    [
      "CAS 84012-19-1"
    ]
  ],
  [
    "ing-cosing-38173",
    "sorbic-acid",
    "Sorbic Acid",
    "Chất bảo quản mỹ phẩm (CosIng)",
    "Fragrance, Preservative",
    "preservative",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Preservative. (Hexa-2,4-dienoic acid).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục V/4 của EU CosIng.",
    "EU CosIng Ref #38173 • CAS 110-44-1 • EC 203-768-7 • Annex V/4. Chức năng công bố: Fragrance, Preservative. Mô tả kỹ thuật: Hexa-2,4-dienoic acid.",
    "38173",
    "V/4",
    [
      "CAS 110-44-1"
    ]
  ],
  [
    "ing-cosing-38174",
    "sorbitan-caprylate",
    "Sorbitan Caprylate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Sorbitan, monooctanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38174 • CAS 60177-36-8 • EC 262-098-3. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Sorbitan, monooctanoate.",
    "38174",
    "",
    [
      "CAS 60177-36-8"
    ]
  ],
  [
    "ing-cosing-38178",
    "sorbitan-distearate",
    "Sorbitan Distearate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Emollient. (Sorbitan, dioctadecanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38178 • CAS 36521-89-8 • EC 253-084-8. Chức năng công bố: Skin Conditioning - Emollient. Mô tả kỹ thuật: Sorbitan, dioctadecanoate.",
    "38178",
    "",
    [
      "CAS 36521-89-8"
    ]
  ],
  [
    "ing-cosing-38179",
    "sorbitan-isostearate",
    "Sorbitan Isostearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Sorbitan, isooctadecanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38179 • CAS 71902-01-7 • EC 276-171-2. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Sorbitan, isooctadecanoate.",
    "38179",
    "",
    [
      "CAS 71902-01-7"
    ]
  ],
  [
    "ing-cosing-38180",
    "sorbitan-laurate",
    "Sorbitan Laurate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Sorbitan laurate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38180 • CAS 1338-39-2 • EC 215-663-3/931-434-7. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Sorbitan laurate.",
    "38180",
    "",
    [
      "CAS 1338-39-2"
    ]
  ],
  [
    "ing-cosing-38181",
    "sorbitan-oleate",
    "Sorbitan Oleate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Sorbitan oleate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38181 • CAS 1338-43-8 • EC 215-665-4. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Sorbitan oleate.",
    "38181",
    "",
    [
      "CAS 1338-43-8"
    ]
  ],
  [
    "ing-cosing-38183",
    "sorbitan-palmitate",
    "Sorbitan Palmitate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Sorbitan palmitate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38183 • CAS 26266-57-9 • EC 247-568-8. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Sorbitan palmitate.",
    "38183",
    "",
    [
      "CAS 26266-57-9"
    ]
  ],
  [
    "ing-cosing-38184",
    "sorbitan-sesquiisostearate",
    "Sorbitan Sesquiisostearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Sorbitan, isooctadecanoate (2:3)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38184 • CAS 71812-38-9. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Sorbitan, isooctadecanoate (2:3).",
    "38184",
    "",
    [
      "CAS 71812-38-9"
    ]
  ],
  [
    "ing-cosing-38185",
    "sorbitan-sesquioleate",
    "Sorbitan Sesquioleate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Sorbitan, (Z)-9-octadecenoate (2:3)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38185 • CAS 8007-43-0 • EC 232-360-1. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Sorbitan, (Z)-9-octadecenoate (2:3).",
    "38185",
    "",
    [
      "serbitan sesquioleate",
      "CAS 8007-43-0"
    ]
  ],
  [
    "ing-cosing-38187",
    "sorbitan-stearate",
    "Sorbitan Stearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Sorbitan stearate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38187 • CAS 1338-41-6 • EC 215-664-9. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Sorbitan stearate.",
    "38187",
    "",
    [
      "CAS 1338-41-6"
    ]
  ],
  [
    "ing-cosing-38190",
    "sorbitan-tristearate",
    "Sorbitan Tristearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Emulsifying",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Surfactant - Emulsifying. (Sorbitan tristearate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38190 • CAS 26658-19-5 • EC 247-891-4. Chức năng công bố: Surfactant - Emulsifying. Mô tả kỹ thuật: Sorbitan tristearate.",
    "38190",
    "",
    [
      "CAS 26658-19-5"
    ]
  ],
  [
    "ing-cosing-38191",
    "sorbitol",
    "Sorbitol",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Humectant",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Humectant. (D-Glucitol).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #38191 • CAS 50-70-4/ 1259528-21-6 (generic) • EC 200-061-5. Chức năng công bố: Fragrance, Humectant. Mô tả kỹ thuật: D-Glucitol.",
    "38191",
    "",
    [
      "CAS 50-70-4/ 1259528-21-6 (generic)"
    ]
  ],
  [
    "ing-cosing-78753",
    "sphingolipids",
    "Sphingolipids",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Sphingolipids).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #78753 • CAS 85116-74-1 • EC 285-526-0. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Sphingolipids.",
    "78753",
    "",
    [
      "CAS 85116-74-1"
    ]
  ],
  [
    "ing-cosing-58450",
    "sphingomonas-ferment-extract",
    "Sphingomonas Ferment Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Sphingomonas Ferment Extract is an extract of the product obtained by the fermentation of Sphingomonas).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #58450. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Sphingomonas Ferment Extract is an extract of the product obtained by the fermentation of Sphingomonas.",
    "58450",
    "",
    []
  ],
  [
    "ing-cosing-78861",
    "squalene",
    "Squalene",
    "Chất làm mềm & khóa ẩm (CosIng) [Cấm EU Annex II]",
    "Hair Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "high",
    0,
    "Công dụng theo EU CosIng: Hair Conditioning, Skin Conditioning - Emollient. (2,6,10,15,19,23-Hexamethyltetracosa-2,6,10,14,18,22-hexaene).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/419 (EC 1223/2009).",
    "EU CosIng Ref #78861 • CAS 111-02-4/7683-64-9 • EC 203-826-1/- • Annex II/419. Chức năng công bố: Hair Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: 2,6,10,15,19,23-Hexamethyltetracosa-2,6,10,14,18,22-hexaene.",
    "78861",
    "II/419",
    [
      "CAS 111-02-4/7683-64-9"
    ]
  ],
  [
    "ing-cosing-78984",
    "steareth-100",
    "Steareth-100",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Gel Forming, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Gel Forming, Surfactant - Cleansing. (Poly(oxy-1,2-ethanediyl), .alpha.-octadecyl-.omega.-hydroxy).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #78984 • CAS 9005-00-9 (Generic). Chức năng công bố: Gel Forming, Surfactant - Cleansing. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-octadecyl-.omega.-hydroxy.",
    "78984",
    "",
    [
      "CAS 9005-00-9 (Generic)"
    ]
  ],
  [
    "ing-cosing-78990",
    "steareth-2",
    "Steareth-2",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl), .alpha.-octadecyl-.omega.-hydroxy).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #78990 • CAS 9005-00-9 (Generic) / 16057-43-5 • EC 500-017-8 / -. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-octadecyl-.omega.-hydroxy.",
    "78990",
    "",
    [
      "CAS 9005-00-9 (Generic) / 16057-43-5"
    ]
  ],
  [
    "ing-cosing-78992",
    "steareth-20",
    "Steareth-20",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Surfactant - Cleansing. (Poly(oxy-1,2-ethanediyl), .alpha.-octadecyl-.omega.-hydroxy).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #78992 • CAS 9005-00-9 (Generic). Chức năng công bố: Cleansing, Surfactant - Cleansing. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-octadecyl-.omega.-hydroxy.",
    "78992",
    "",
    [
      "CAS 9005-00-9 (Generic)"
    ]
  ],
  [
    "ing-cosing-79291",
    "steareth-21",
    "Steareth-21",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Surfactant - Cleansing. (Poly(oxy-1,2-ethanediyl), .alpha.-octadecyl-.omega.-hydroxy).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #79291 • CAS 9005-00-9 (Generic). Chức năng công bố: Cleansing, Surfactant - Cleansing. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-octadecyl-.omega.-hydroxy.",
    "79291",
    "",
    [
      "CAS 9005-00-9 (Generic)"
    ]
  ],
  [
    "ing-cosing-38326",
    "stearyl-dimethicone",
    "Stearyl Dimethicone",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Siloxanes and silicones, di-me, me stearyl).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38326 • CAS 67762-83-8. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Siloxanes and silicones, di-me, me stearyl.",
    "38326",
    "",
    [
      "CAS 67762-83-8"
    ]
  ],
  [
    "ing-cosing-38334",
    "stearyl-glycyrrhetinate",
    "Stearyl Glycyrrhetinate",
    "Hoạt chất làm dịu da (CosIng)",
    "Skin Conditioning, Soothing",
    "soothing",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Soothing. (Olean-12-en-29-oic acid, 3-hydroxy-11-oxo-, octadecyl ester, (3.beta.,20.beta.)-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38334 • CAS 13832-70-7. Chức năng công bố: Skin Conditioning, Soothing. Mô tả kỹ thuật: Olean-12-en-29-oic acid, 3-hydroxy-11-oxo-, octadecyl ester, (3.beta.,20.beta.)-.",
    "38334",
    "",
    [
      "CAS 13832-70-7"
    ]
  ],
  [
    "ing-cosing-41112",
    "styrene",
    "Styrene",
    "Dung môi hòa tan nền (CosIng) [Cấm EU Annex II]",
    "Solvent",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Solvent. (Ethenyl-benzene; Vinylbenzene; Phenylethylene; Styrol; Styrolene; Cinnamene).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục II/1575 (EC 1223/2009).",
    "EU CosIng Ref #41112 • CAS 100-42-5 • EC 202-851-5 • Annex II/1575. Chức năng công bố: Solvent. Mô tả kỹ thuật: Ethenyl-benzene; Vinylbenzene; Phenylethylene; Styrol; Styrolene; Cinnamene.",
    "41112",
    "II/1575",
    [
      "CAS 100-42-5"
    ]
  ],
  [
    "ing-cosing-79303",
    "styrene-acrylates-copolymer",
    "Styrene/Acrylates Copolymer",
    "Chất tạo màng bảo vệ bề mặt (CosIng)",
    "Film Forming, Opacifying",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Opacifying. (Styrene/Acrylates Copolymer is a polymer of Styrene and a monomer consisting of Acrylic Acid, Methacrylic Acid or one of their simple esters).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #79303 • CAS 27306-39-4; 25034-86-0; 25085-34-1; 9010-92-8 • EC -. Chức năng công bố: Film Forming, Opacifying. Mô tả kỹ thuật: Styrene/Acrylates Copolymer is a polymer of Styrene and a monomer consisting of Acrylic Acid, Methacrylic Acid or one of their simple esters..",
    "79303",
    "",
    []
  ],
  [
    "ing-cosing-38382",
    "sucrose-cocoate",
    "Sucrose Cocoate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Antistatic, Skin Conditioning",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antistatic, Skin Conditioning. (Fatty acids, coco, esters with sucrose).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38382 • CAS 91031-88-8 • EC 292-993-4. Chức năng công bố: Antistatic, Skin Conditioning. Mô tả kỹ thuật: Fatty acids, coco, esters with sucrose.",
    "38382",
    "",
    [
      "CAS 91031-88-8"
    ]
  ],
  [
    "ing-cosing-80456",
    "sucrose-laurate",
    "Sucrose Laurate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Sucrose laurate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80456 • CAS 25339-99-5 / 37266-93-6 • EC 246-873-3 / 253-432-9. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Sucrose laurate.",
    "80456",
    "",
    [
      "CAS 25339-99-5 / 37266-93-6"
    ]
  ],
  [
    "ing-cosing-80469",
    "sucrose-stearate",
    "Sucrose Stearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Sucrose stearate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80469 • CAS 25168-73-4 / 37318-31-3 • EC 246-705-9 / 253-459-6. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Sucrose stearate.",
    "80469",
    "",
    [
      "CAS 25168-73-4 / 37318-31-3"
    ]
  ],
  [
    "ing-cosing-80472",
    "sucrose-tristearate",
    "Sucrose Tristearate",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Sucrose tristearate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #80472 • CAS 27923-63-3 • EC 248-731-6. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Sucrose tristearate.",
    "80472",
    "",
    [
      "CAS 27923-63-3"
    ]
  ],
  [
    "ing-cosing-38425",
    "synthetic-beeswax",
    "Synthetic Beeswax",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Binding, Emulsion Stabilising",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Emulsion Stabilising. (Beeswax, synthetic. The complex reaction product of blended acids and blended alcohols which simulates the composition of natural beeswax. I).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38425 • CAS 71243-51-1 • EC 275-286-5. Chức năng công bố: Binding, Emulsion Stabilising. Mô tả kỹ thuật: Beeswax, synthetic. The complex reaction product of blended acids and blended alcohols which simulates the composition of natural beeswax. It consists.",
    "38425",
    "",
    [
      "CAS 71243-51-1"
    ]
  ],
  [
    "ing-cosing-80523",
    "synthetic-wax",
    "Synthetic Wax",
    "Hương liệu / Tạo mùi (CosIng)",
    "Abrasive, Binding",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Abrasive, Binding. (Synthetic Wax is a hydrocarbon wax derived generally through Fischer-Tropsch or ethylene polymerization processes).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80523 • CAS 8002-74-2; 68527-08-2 • EC 232-315-6. Chức năng công bố: Abrasive, Binding. Mô tả kỹ thuật: Synthetic Wax is a hydrocarbon wax derived generally through Fischer-Tropsch or ethylene polymerization processes..",
    "80523",
    "",
    [
      "◦Paraffin wax (RIFM)",
      "CAS 8002-74-2; 68527-08-2"
    ]
  ],
  [
    "ing-cosing-38478",
    "t-butyl-alcohol",
    "T-butyl Alcohol",
    "Hương liệu / Tạo mùi (CosIng)",
    "Denaturant, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Denaturant, Perfuming. (2-Methylpropan-2-ol).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #38478 • CAS 75-65-0 • EC 200-889-7. Chức năng công bố: Denaturant, Perfuming. Mô tả kỹ thuật: 2-Methylpropan-2-ol.",
    "38478",
    "",
    [
      "CAS 75-65-0"
    ]
  ],
  [
    "ing-cosing-60067",
    "tapioca-starch",
    "Tapioca Starch",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Viscosity Controlling. (Tapioca Starch is the starch obtained from tapioca. It consists primarily of amylose and amylopectin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #60067 • CAS 9005-25-8 • EC 232-679-6. Chức năng công bố: Viscosity Controlling. Mô tả kỹ thuật: Tapioca Starch is the starch obtained from tapioca. It consists primarily of amylose and amylopectin.",
    "60067",
    "",
    [
      "CAS 9005-25-8"
    ]
  ],
  [
    "ing-cosing-38477",
    "taurine",
    "Taurine",
    "Chất điều chỉnh & đệm pH (CosIng)",
    "Buffering",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Buffering. (Ethanesulfonic acid, 2-amino-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38477 • CAS 107-35-7 • EC 203-483-8. Chức năng công bố: Buffering. Mô tả kỹ thuật: Ethanesulfonic acid, 2-amino-.",
    "38477",
    "",
    [
      "CAS 107-35-7"
    ]
  ],
  [
    "ing-cosing-80711",
    "terpineol",
    "Terpineol",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Terpineol; p-Menthenol (mixed isomers)).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80711 • CAS 8000-41-7 • EC 232-268-1. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Terpineol; p-Menthenol (mixed isomers).",
    "80711",
    "",
    [
      "CAS 8000-41-7"
    ]
  ],
  [
    "ing-cosing-60238",
    "tetrahydrobisdemethoxydiferuloylmethane",
    "Tetrahydrobisdemethoxydiferuloylmethane",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Oral Care",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Oral Care. (Tetrahydrobisdemethoxycurcumin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #60238 • CAS 113482-94-3. Chức năng công bố: Antioxidant, Oral Care. Mô tả kỹ thuật: Tetrahydrobisdemethoxycurcumin.",
    "60238",
    "",
    [
      "CAS 113482-94-3"
    ]
  ],
  [
    "ing-cosing-60240",
    "tetrahydrodemethoxydiferuloylmethane",
    "Tetrahydrodemethoxydiferuloylmethane",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Oral Care",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Oral Care. (Tetrahydrodemethoxycurcumin).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #60240 • CAS 149579-07-7. Chức năng công bố: Antioxidant, Oral Care. Mô tả kỹ thuật: Tetrahydrodemethoxycurcumin.",
    "60240",
    "",
    [
      "CAS 149579-07-7"
    ]
  ],
  [
    "ing-cosing-84400",
    "tetrasodium-glutamate-diacetate",
    "Tetrasodium Glutamate Diacetate",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Chelating",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Chelating. (L-Aspartic Acid, N, N-bis(zarboxylatomethyl )-L-glutamate; Tetrasodium N,N-bis(carboxylatomethyl)-L-glutamate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84400 • CAS 51981-21-6 • EC 257-573-7. Chức năng công bố: Chelating. Mô tả kỹ thuật: L-Aspartic Acid, N, N-bis(zarboxylatomethyl )-L-glutamate; Tetrasodium N,N-bis(carboxylatomethyl)-L-glutamate.",
    "84400",
    "",
    [
      "CAS 51981-21-6"
    ]
  ],
  [
    "ing-cosing-83858",
    "theobroma-cacao-seed-extract",
    "Theobroma Cacao Seed Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant. (Theobroma Cacao Seed Extract is the extract of the seeds of the Cocoa, Theobroma cacao L., Sterculiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83858 • CAS 84649-99-0 / 8002-31-1 • EC 283-480-6 / -. Chức năng công bố: Antioxidant. Mô tả kỹ thuật: Theobroma Cacao Seed Extract is the extract of the seeds of the Cocoa, Theobroma cacao L., Sterculiaceae.",
    "83858",
    "",
    [
      "CAS 84649-99-0 / 8002-31-1"
    ]
  ],
  [
    "ing-cosing-38580",
    "thiamine-hcl",
    "Thiamine Hcl",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Skin Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (Thiazolium, 3-[(4-amino-2-methyl-5-pyrimidinyl)methyl]-5-(2-hydroxyethyl)-4-methyl-, chloride, monohydrochloride).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #38580 • CAS 67-03-8 • EC 200-641-8. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: Thiazolium, 3-[(4-amino-2-methyl-5-pyrimidinyl)methyl]-5-(2-hydroxyethyl)-4-methyl-, chloride, monohydrochloride.",
    "38580",
    "",
    [
      "thiamine hydrochloride",
      "CAS 67-03-8"
    ]
  ],
  [
    "ing-cosing-59746",
    "thymus-vulgaris-flower-leaf-extract",
    "Thymus Vulgaris Flower/Leaf Extract",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Skin Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Skin Conditioning. (Thymus Vulgaris Extract is an extract of the flowers and leaves of the Thyme, Thymus vulgaris L., Lamiaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #59746 • CAS 84929-51-1 • EC 284-535-7. Chức năng công bố: Fragrance, Skin Conditioning. Mô tả kỹ thuật: Thymus Vulgaris Extract is an extract of the flowers and leaves of the Thyme, Thymus vulgaris L., Lamiaceae.",
    "59746",
    "",
    [
      "CAS 84929-51-1"
    ]
  ],
  [
    "ing-cosing-59748",
    "thymus-vulgaris-leaf-extract",
    "Thymus Vulgaris Leaf Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Protecting. (Thymus Vulgaris Leaf Extract is an extract of the leaves of the Thyme, Thymus vulgaris L., Lamiaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59748 • CAS 84929-51-1 • EC 284-535-7. Chức năng công bố: Skin Protecting. Mô tả kỹ thuật: Thymus Vulgaris Leaf Extract is an extract of the leaves of the Thyme, Thymus vulgaris L., Lamiaceae.",
    "59748",
    "",
    [
      "CAS 84929-51-1"
    ]
  ],
  [
    "ing-cosing-80260",
    "tin-oxide",
    "Tin Oxide",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Abrasive, Bulking",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Bulking. (Tin dioxide (CI 77861)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #80260 • CAS 18282-10-5 • EC 242-159-0. Chức năng công bố: Abrasive, Bulking. Mô tả kỹ thuật: Tin dioxide (CI 77861).",
    "80260",
    "",
    [
      "CAS 18282-10-5"
    ]
  ],
  [
    "ing-cosing-59776",
    "tocopheryl-glucoside",
    "Tocopheryl Glucoside",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Tocopheryl Glucoside).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59776. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Tocopheryl Glucoside.",
    "59776",
    "",
    []
  ],
  [
    "ing-cosing-83021",
    "tremella-fuciformis-polysaccharide",
    "Tremella Fuciformis Polysaccharide",
    "Chất tạo màng bảo vệ bề mặt (CosIng)",
    "Emulsion Stabilising, Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Emulsion Stabilising, Film Forming. (Tremella Fuciformis Polysaccharide is the polysaccharide fraction derived from the Mushroom, Tremella fuciformis).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83021 • CAS - • EC -. Chức năng công bố: Emulsion Stabilising, Film Forming. Mô tả kỹ thuật: Tremella Fuciformis Polysaccharide is the polysaccharide fraction derived from the Mushroom, Tremella fuciformis.",
    "83021",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-82232",
    "triacontanyl-pvp",
    "Triacontanyl PVP",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Film Forming, Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Film Forming, Humectant. (2-Pyrrolidinone, 1-ethenyl-, polymer with 1-triacontene).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #82232 • CAS 136445-69-7 • EC -. Chức năng công bố: Film Forming, Humectant. Mô tả kỹ thuật: 2-Pyrrolidinone, 1-ethenyl-, polymer with 1-triacontene.",
    "82232",
    "",
    [
      "CAS 136445-69-7"
    ]
  ],
  [
    "ing-cosing-38647",
    "tribehenin",
    "Tribehenin",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Propane-1,2,3-triyl tridocosanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38647 • CAS 18641-57-1 • EC 242-471-7. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Propane-1,2,3-triyl tridocosanoate.",
    "38647",
    "",
    [
      "CAS 18641-57-1"
    ]
  ],
  [
    "ing-cosing-59796",
    "tribehenin-peg-20-esters",
    "Tribehenin PEG-20 Esters",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Tribehenin PEG-20 Esters is the complex mixture formed by the transesterificatin of Tribehenin and PEG-20).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #59796. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Tribehenin PEG-20 Esters is the complex mixture formed by the transesterificatin of Tribehenin and PEG-20..",
    "59796",
    "",
    []
  ],
  [
    "ing-cosing-41150",
    "tridecane",
    "Tridecane",
    "Hương liệu / Tạo mùi (CosIng)",
    "Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Perfuming. (Tridecane).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #41150 • CAS 629-50-5 • EC 211-093-4. Chức năng công bố: Perfuming. Mô tả kỹ thuật: Tridecane.",
    "41150",
    "",
    [
      "CAS 629-50-5"
    ]
  ],
  [
    "ing-cosing-80313",
    "trideceth-10",
    "Trideceth-10",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Cleansing, Surfactant - Cleansing",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Cleansing, Surfactant - Cleansing. (Poly(oxy-1,2-ethanediyl), .alpha.-tridecyl-.omega.-hydroxy; Isotridecanol, ethoxylated).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80313 • CAS 24938-91-8 / 69011-36-5 • EC *607-463-3 / 500-241-6. Chức năng công bố: Cleansing, Surfactant - Cleansing. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-tridecyl-.omega.-hydroxy; Isotridecanol, ethoxylated.",
    "80313",
    "",
    [
      "CAS 24938-91-8 / 69011-36-5"
    ]
  ],
  [
    "ing-cosing-80330",
    "trideceth-6",
    "Trideceth-6",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl), .alpha.-tridecyl-.omega.-hydroxy; Isotridecanol, ethoxylated).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80330 • CAS 24938-91-8 / 69011-36-5 • EC *607-463-3 / 500-241-6. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-tridecyl-.omega.-hydroxy; Isotridecanol, ethoxylated.",
    "80330",
    "",
    [
      "CAS 24938-91-8 / 69011-36-5"
    ]
  ],
  [
    "ing-cosing-80335",
    "trideceth-9",
    "Trideceth-9",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Surfactant - Cleansing, Surfactant - Emulsifying",
    "surfactant",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Surfactant - Cleansing, Surfactant - Emulsifying. (Poly(oxy-1,2-ethanediyl), .alpha.-tridecyl-.omega.-hydroxy; Isotridecanol, ethoxylated).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80335 • CAS 24938-91-8 / 69011-36-5 • EC *607-463-3 / 500-241-6. Chức năng công bố: Surfactant - Cleansing, Surfactant - Emulsifying. Mô tả kỹ thuật: Poly(oxy-1,2-ethanediyl), .alpha.-tridecyl-.omega.-hydroxy; Isotridecanol, ethoxylated.",
    "80335",
    "",
    [
      "CAS 24938-91-8 / 69011-36-5"
    ]
  ],
  [
    "ing-cosing-38697",
    "tridecyl-stearate",
    "Tridecyl Stearate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Tridecyl stearate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38697 • CAS 31556-45-3 • EC 250-696-7. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Tridecyl stearate.",
    "38697",
    "",
    [
      "CAS 31556-45-3"
    ]
  ],
  [
    "ing-cosing-38699",
    "tridecyl-trimellitate",
    "Tridecyl Trimellitate",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Tri(tridecyl) benzene-1,2,4-tricarboxylate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38699 • CAS 94109-09-8 • EC 302-446-4. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Tri(tridecyl) benzene-1,2,4-tricarboxylate.",
    "38699",
    "",
    [
      "CAS 94109-09-8"
    ]
  ],
  [
    "ing-cosing-59822",
    "triethoxycaprylylsilane",
    "Triethoxycaprylylsilane",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Binding",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding. (Silane, triethoxyoctyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59822 • CAS 2943-75-1 • EC 220-941-2. Chức năng công bố: Binding. Mô tả kỹ thuật: Silane, triethoxyoctyl-.",
    "59822",
    "",
    [
      "CAS 2943-75-1"
    ]
  ],
  [
    "ing-cosing-59824",
    "triethoxysilylethyl-polydimethylsiloxyethyl-dimethicone",
    "Triethoxysilylethyl Polydimethylsiloxyethyl Dimethicone",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Triethoxysilylethyl polydimethylsiloxyethyl dimethicone).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59824 • CAS - • EC -. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Triethoxysilylethyl polydimethylsiloxyethyl dimethicone.",
    "59824",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-80375",
    "triethyl-citrate",
    "Triethyl Citrate",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Triethyl citrate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80375 • CAS 77-93-0 • EC 201-070-7. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Triethyl citrate.",
    "80375",
    "",
    [
      "CAS 77-93-0"
    ]
  ],
  [
    "ing-cosing-80354",
    "triethylhexanoin",
    "Triethylhexanoin",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Hair Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Hair Conditioning. (Propane-1,2,3-triyl 2-ethylhexanoate).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80354 • CAS 7360-38-5 • EC 230-896-0. Chức năng công bố: Fragrance, Hair Conditioning. Mô tả kỹ thuật: Propane-1,2,3-triyl 2-ethylhexanoate.",
    "80354",
    "",
    [
      "CAS 7360-38-5"
    ]
  ],
  [
    "ing-cosing-38718",
    "trihydroxystearin",
    "Trihydroxystearin",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Skin Conditioning, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Viscosity Controlling. (1,2,3-Propanetriyl tris(12-hydroxyoctadecanoate)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38718 • CAS 139-44-6 • EC 205-364-6. Chức năng công bố: Skin Conditioning, Viscosity Controlling. Mô tả kỹ thuật: 1,2,3-Propanetriyl tris(12-hydroxyoctadecanoate).",
    "38718",
    "",
    [
      "CAS 139-44-6"
    ]
  ],
  [
    "ing-cosing-38725",
    "triisostearin",
    "Triisostearin",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Skin Conditioning, Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Viscosity Controlling. (1,2,3-Propanetriyl triisooctadecanoate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38725 • CAS 26942-95-0 • EC 248-122-5. Chức năng công bố: Skin Conditioning, Viscosity Controlling. Mô tả kỹ thuật: 1,2,3-Propanetriyl triisooctadecanoate.",
    "38725",
    "",
    [
      "CAS 26942-95-0"
    ]
  ],
  [
    "ing-cosing-59874",
    "tripeptide-1",
    "Tripeptide-1",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Protecting. (Tripeptide-1 is a synthetic peptide containing glycine, histidine, and lysine).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59874 • CAS - • EC -. Chức năng công bố: Skin Conditioning, Skin Protecting. Mô tả kỹ thuật: Tripeptide-1 is a synthetic peptide containing glycine, histidine, and lysine.",
    "59874",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-83271",
    "tris-biphenyl-triazine",
    "Tris-biphenyl Triazine",
    "Màng lọc chống nắng UV (CosIng)",
    "Light Stabilizer, Uv Absorber",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Light Stabilizer, Uv Absorber. (1,3,5-Triazine, 2,4,6-Tris([1,1'-Biphenyl]-4-yl)-).",
    "Chịu quy định giới hạn / cảnh báo nhãn theo Phụ lục VI/29 của EU CosIng.",
    "EU CosIng Ref #83271 • CAS 31274-51-8 • EC - • Annex VI/29. Chức năng công bố: Light Stabilizer, Uv Absorber. Mô tả kỹ thuật: 1,3,5-Triazine, 2,4,6-Tris([1,1'-Biphenyl]-4-yl)-.",
    "83271",
    "VI/29",
    [
      "CAS 31274-51-8"
    ]
  ],
  [
    "ing-cosing-59885",
    "trisiloxane",
    "Trisiloxane",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Antifoaming, Skin Conditioning",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Antifoaming, Skin Conditioning. (Trisiloxane, Octamethyl-).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #59885 • CAS 107-51-7 • EC 203-497-4. Chức năng công bố: Antifoaming, Skin Conditioning. Mô tả kỹ thuật: Trisiloxane, Octamethyl-.",
    "59885",
    "",
    [
      "CAS 107-51-7"
    ]
  ],
  [
    "ing-cosing-38772",
    "trisodium-edta",
    "Trisodium EDTA",
    "Chất ổn định kim loại / Chelating (CosIng)",
    "Chelating",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Chelating. (Trisodium hydrogen ethylenediaminetetraacetate).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38772 • CAS 150-38-9 • EC 205-758-8. Chức năng công bố: Chelating. Mô tả kỹ thuật: Trisodium hydrogen ethylenediaminetetraacetate.",
    "38772",
    "",
    [
      "edetate trisodium",
      "CAS 150-38-9"
    ]
  ],
  [
    "ing-cosing-38786",
    "triticum-vulgare-germ-extract",
    "Triticum Vulgare Germ Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Protecting. (Triticum Vulgare Germ Extract is an extract of the germ of the wheat, Triticum vulgare, Gramineae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38786 • CAS 84012-44-2 • EC 281-689-7. Chức năng công bố: Skin Conditioning, Skin Protecting. Mô tả kỹ thuật: Triticum Vulgare Germ Extract is an extract of the germ of the wheat, Triticum vulgare, Gramineae.",
    "38786",
    "",
    [
      "CAS 84012-44-2"
    ]
  ],
  [
    "ing-cosing-80436",
    "triticum-vulgare-starch",
    "Triticum Vulgare Starch",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Abrasive, Absorbent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Absorbent. (Triticum Vulgare Starch is a high-polymeric carbohydrate material usually derived from the Wheat, Triticum vulgare, Poaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #80436 • CAS 9005-25-8 • EC 232-679-6. Chức năng công bố: Abrasive, Absorbent. Mô tả kỹ thuật: Triticum Vulgare Starch is a high-polymeric carbohydrate material usually derived from the Wheat, Triticum vulgare, Poaceae.",
    "80436",
    "",
    [
      "starch",
      "CAS 9005-25-8"
    ]
  ],
  [
    "ing-cosing-85415",
    "undecane",
    "Undecane",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient.",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85415 • CAS 1120-21-4 • EC 214-300-6. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient.",
    "85415",
    "",
    [
      "CAS 1120-21-4"
    ]
  ],
  [
    "ing-cosing-60006",
    "vaccinium-macrocarpon-seed-oil",
    "Vaccinium Macrocarpon Seed Oil",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Vaccinium Macrocarpon Seed Oil is the fixed oil expressed from the seeds of the Cranberry, Vaccinium macrocarpon, Ericaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #60006 • CAS 91770-88-6 • EC 294-875-8. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Vaccinium Macrocarpon Seed Oil is the fixed oil expressed from the seeds of the Cranberry, Vaccinium macrocarpon, Ericaceae.",
    "60006",
    "",
    [
      "CAS 91770-88-6"
    ]
  ],
  [
    "ing-cosing-60017",
    "vaccinium-myrtillus-fruit-extract",
    "Vaccinium Myrtillus Fruit Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning - Miscellaneous",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning - Miscellaneous. (Vaccinium Myrtillus Fruit Extract is the extract of the fruit of Vaccinium myrtillus, Ericaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #60017 • CAS 84082-34-8 • EC 281-983-5. Chức năng công bố: Skin Conditioning - Miscellaneous. Mô tả kỹ thuật: Vaccinium Myrtillus Fruit Extract is the extract of the fruit of Vaccinium myrtillus, Ericaceae..",
    "60017",
    "",
    [
      "CAS 84082-34-8"
    ]
  ],
  [
    "ing-cosing-85323",
    "vaccinium-myrtillus-fruit-water",
    "Vaccinium Myrtillus Fruit Water",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Vaccinium Myrtillus Fruit Water is the aqueous solution of the steam distillates obtained from the fruit of the Myrtle, Vaccinium myrtillus).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #85323 • CAS 84082-34-8 • EC 281-983-5. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Vaccinium Myrtillus Fruit Water is the aqueous solution of the steam distillates obtained from the fruit of the Myrtle, Vaccinium myrtillus L., Ericac.",
    "85323",
    "",
    [
      "CAS 84082-34-8"
    ]
  ],
  [
    "ing-cosing-38868",
    "vanillin",
    "Vanillin",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance. (Vanillin).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #38868 • CAS 121-33-5 • EC 204-465-2. Chức năng công bố: Fragrance. Mô tả kỹ thuật: Vanillin.",
    "38868",
    "",
    [
      "CAS 121-33-5"
    ]
  ],
  [
    "ing-cosing-89680",
    "vateria-indica-bark-extract",
    "Vateria Indica Bark Extract",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Conditioning. (Vateria Indica Bark Extract is the extract of the bark of Vateria indica).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #89680. Chức năng công bố: Antioxidant, Skin Conditioning. Mô tả kỹ thuật: Vateria Indica Bark Extract is the extract of the bark of Vateria indica.",
    "89680",
    "",
    []
  ],
  [
    "ing-cosing-84211",
    "vinyl-dimethicone",
    "Vinyl Dimethicone",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Viscosity Controlling",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Viscosity Controlling. (Silicones and siloxanes, dimethyl, ethenyl methyl, ethenyldimethylsilyl terminated).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84211 • CAS 53529-60-5 • EC -. Chức năng công bố: Viscosity Controlling. Mô tả kỹ thuật: Silicones and siloxanes, dimethyl, ethenyl methyl, ethenyldimethylsilyl terminated.",
    "84211",
    "",
    [
      "CAS 53529-60-5"
    ]
  ],
  [
    "ing-cosing-84861",
    "vitis-vinifera-bud-extract",
    "Vitis Vinifera Bud Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Vitis Vinifera Bud Extract is the extract of the buds of the Grape, Vitis Vinifera L., Vitaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84861 • CAS 85594-37-2 / 84929-27-1 • EC 287-896-9 / 284-511-6. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Vitis Vinifera Bud Extract is the extract of the buds of the Grape, Vitis Vinifera L., Vitaceae.",
    "84861",
    "",
    [
      "CAS 85594-37-2 / 84929-27-1"
    ]
  ],
  [
    "ing-cosing-84866",
    "vitis-vinifera-fruit-meristem-cell-culture",
    "Vitis Vinifera Fruit Meristem Cell Culture",
    "Chất chống oxy hóa công thức (CosIng)",
    "Antioxidant, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Antioxidant, Skin Protecting. (Vitis Vinifera Fruit Meristem Cell Culture is a suspension of the cultured meristem cells of the Red Grape, Vitis Vinifera L., Vitaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #84866 • CAS - • EC -. Chức năng công bố: Antioxidant, Skin Protecting. Mô tả kỹ thuật: Vitis Vinifera Fruit Meristem Cell Culture is a suspension of the cultured meristem cells of the Red Grape, Vitis Vinifera L., Vitaceae.",
    "84866",
    "",
    [
      "CAS -"
    ]
  ],
  [
    "ing-cosing-80652",
    "vitis-vinifera-seed-extract",
    "Vitis Vinifera Seed Extract",
    "Màng lọc chống nắng UV (CosIng)",
    "Anti-Seborrheic, Antimicrobial",
    "uv_filter",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Antimicrobial. (Vitis Vinifera Seed Extract is an extract of the seeds of the Red Grape, Vitis Vinifera L., Vitaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #80652 • CAS 84929-27-1 • EC 284-511-6. Chức năng công bố: Anti-Seborrheic, Antimicrobial. Mô tả kỹ thuật: Vitis Vinifera Seed Extract is an extract of the seeds of the Red Grape, Vitis Vinifera L., Vitaceae.",
    "80652",
    "",
    [
      "CAS 84929-27-1"
    ]
  ],
  [
    "ing-cosing-80653",
    "vitis-vinifera-seed-oil",
    "Vitis Vinifera Seed Oil",
    "Chất làm mềm & khóa ẩm (CosIng)",
    "Skin Conditioning, Skin Conditioning - Emollient",
    "emollient",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Conditioning - Emollient. (Vitis Vinifera Seed Oil is the fixed oil, consisting primarily of the glycerides of the fatty acids, obtained by pressing the seeds of the G).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #80653 • CAS 85594-37-2 / 84929-27-1 / 8024-22-4 • EC 287-896-9 / 284-511-6 / -. Chức năng công bố: Skin Conditioning, Skin Conditioning - Emollient. Mô tả kỹ thuật: Vitis Vinifera Seed Oil is the fixed oil, consisting primarily of the glycerides of the fatty acids, obtained by pressing the seeds of the Grape, Viti.",
    "80653",
    "",
    [
      "CAS 85594-37-2 / 84929-27-1 / 8024-22-4"
    ]
  ],
  [
    "ing-cosing-60146",
    "vitreoscilla-ferment",
    "Vitreoscilla Ferment",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Vitreoscilla Ferment is product obtained by the fermentation of Vitreoscilla).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #60146. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Vitreoscilla Ferment is product obtained by the fermentation of Vitreoscilla.",
    "60146",
    "",
    []
  ],
  [
    "ing-cosing-60156",
    "vp-eicosene-copolymer",
    "Vp/Eicosene Copolymer",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Binding, Film Forming",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Film Forming. (2-Pyrrolidinone, 1-ethenyl-, polymer with 1-eicosene).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #60156 • CAS 28211-18-9. Chức năng công bố: Binding, Film Forming. Mô tả kỹ thuật: 2-Pyrrolidinone, 1-ethenyl-, polymer with 1-eicosene.",
    "60156",
    "",
    [
      "CAS 28211-18-9"
    ]
  ],
  [
    "ing-cosing-60157",
    "vp-hexadecene-copolymer",
    "Vp/Hexadecene Copolymer",
    "Chất làm sạch / Nhũ hóa (CosIng)",
    "Binding, Dispersing Non-Surfactant",
    "surfactant",
    "low",
    0,
    "Công dụng theo EU CosIng: Binding, Dispersing Non-Surfactant. (VP/Hexadecene Copolymer is a polymer of Hexadecene and N-Vinyl Pyrrolidone monomers).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #60157 • CAS 32440-50-9/63231-81-2 • EC -/-. Chức năng công bố: Binding, Dispersing Non-Surfactant. Mô tả kỹ thuật: VP/Hexadecene Copolymer is a polymer of Hexadecene and N-Vinyl Pyrrolidone monomers..",
    "60157",
    "",
    [
      "CAS 32440-50-9/63231-81-2"
    ]
  ],
  [
    "ing-cosing-60191",
    "withania-somnifera-root-extract",
    "Withania Somnifera Root Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning. (Withania Somnifera Root Extract is an extract of the roots of the Winter-cherry, Withania somnifera L., Solanaceae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #60191 • CAS 90147-43-6 • EC 290-434-9. Chức năng công bố: Skin Conditioning. Mô tả kỹ thuật: Withania Somnifera Root Extract is an extract of the roots of the Winter-cherry, Withania somnifera L., Solanaceae.",
    "60191",
    "",
    [
      "CAS 90147-43-6"
    ]
  ],
  [
    "ing-cosing-38920",
    "xylitol",
    "Xylitol",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Anti-Seborrheic, Deodorant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Anti-Seborrheic, Deodorant. (Xylitol).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38920 • CAS 87-99-0 • EC 201-788-0. Chức năng công bố: Anti-Seborrheic, Deodorant. Mô tả kỹ thuật: Xylitol.",
    "38920",
    "",
    [
      "CAS 87-99-0"
    ]
  ],
  [
    "ing-cosing-60201",
    "xylitylglucoside",
    "Xylitylglucoside",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant, Skin Conditioning",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant, Skin Conditioning. (Xylitylglucoside).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #60201. Chức năng công bố: Humectant, Skin Conditioning. Mô tả kỹ thuật: Xylitylglucoside.",
    "60201",
    "",
    []
  ],
  [
    "ing-cosing-83949",
    "yeast-amino-acids",
    "Yeast Amino Acids",
    "Chất hút ẩm / Giữ ẩm da (CosIng)",
    "Humectant",
    "humectant",
    "low",
    0,
    "Công dụng theo EU CosIng: Humectant. (Yeast Amino Acids are the amino acids derived from Yeast).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #83949 • CAS 65072-01-7 • EC -. Chức năng công bố: Humectant. Mô tả kỹ thuật: Yeast Amino Acids are the amino acids derived from Yeast.",
    "83949",
    "",
    [
      "CAS 65072-01-7"
    ]
  ],
  [
    "ing-cosing-92474",
    "yeast-extract",
    "Yeast Extract",
    "Thành phần điều hòa da (CosIng)",
    "Skin Conditioning, Skin Protecting",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Skin Conditioning, Skin Protecting. (Faex (EU),Yeast Extract (1),Yeast Extract (2),Yeast Extract (3),Yeast Extract (4),Yeast Extract (5)).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #92474 • CAS 8013-01-2,68876-77-7 • EC 232-387-9 (I),. Chức năng công bố: Skin Conditioning, Skin Protecting. Mô tả kỹ thuật: Faex (EU),Yeast Extract (1),Yeast Extract (2),Yeast Extract (3),Yeast Extract (4),Yeast Extract (5).",
    "92474",
    "",
    [
      "CAS 8013-01-2,68876-77-7"
    ]
  ],
  [
    "ing-cosing-80735",
    "zea-mays-oil",
    "Zea Mays Oil",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Hair Conditioning",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Hair Conditioning. (Zea Mays Oil is the refined fixed oil obtained from wet milling of the Corn, Zea mays L., Gramineae. It consists primarily of the glycerides).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #80735 • CAS 8001-30-7 • EC 232-281-2. Chức năng công bố: Fragrance, Hair Conditioning. Mô tả kỹ thuật: Zea Mays Oil is the refined fixed oil obtained from wet milling of the Corn, Zea mays L., Gramineae. It consists primarily of the glycerides of the fa.",
    "80735",
    "",
    [
      "CAS 8001-30-7"
    ]
  ],
  [
    "ing-cosing-38946",
    "zea-mays-starch",
    "Zea Mays Starch",
    "Chất tạo kết cấu / Độ đặc (CosIng)",
    "Abrasive, Absorbent",
    "other",
    "low",
    0,
    "Công dụng theo EU CosIng: Abrasive, Absorbent. (Zea Mays Starch is a high-polymeric carbohydrate material usually derived from the peeled seeds of the Corn, Zea mays L., Gramineae).",
    "Chưa ghi nhận hạn chế Annex riêng trên EU CosIng; cân nhắc phản ứng cá nhân theo công thức tổng thể.",
    "EU CosIng Ref #38946 • CAS 9005-25-8 • EC 232-679-6. Chức năng công bố: Abrasive, Absorbent. Mô tả kỹ thuật: Zea Mays Starch is a high-polymeric carbohydrate material usually derived from the peeled seeds of the Corn, Zea mays L., Gramineae.",
    "38946",
    "",
    [
      "starch",
      "CAS 9005-25-8"
    ]
  ],
  [
    "ing-cosing-38961",
    "zinc-gluconate",
    "Zinc Gluconate",
    "Thành phần điều hòa da (CosIng) [Cấm EU Annex II]",
    "Antimicrobial, Deodorant",
    "other",
    "high",
    0,
    "Công dụng theo EU CosIng: Antimicrobial, Deodorant. (bis(D-Gluconato-O1,O2)zinc).",
    "Bị cấm sử dụng trong mỹ phẩm tại EU theo Phụ lục III/24 (EC 1223/2009).",
    "EU CosIng Ref #38961 • CAS 4468-02-4 • EC 224-736-9 • Annex III/24. Chức năng công bố: Antimicrobial, Deodorant. Mô tả kỹ thuật: bis(D-Gluconato-O1,O2)zinc.",
    "38961",
    "III/24",
    [
      "CAS 4468-02-4"
    ]
  ],
  [
    "ing-cosing-60316",
    "zingiber-officinale-root-extract",
    "Zingiber Officinale Root Extract",
    "Hương liệu / Tạo mùi (CosIng)",
    "Fragrance, Perfuming",
    "fragrance",
    "moderate",
    0,
    "Công dụng theo EU CosIng: Fragrance, Perfuming. (Zingiber Officinale Extract is an extract of the roots of the Ginger, Zingiber officinalis L., Zingiberaceae).",
    "Có thể gây châm chích nhẹ với da rất nhạy cảm nếu nằm ở đầu bảng thành phần hoặc dùng sản phẩm lưu.",
    "EU CosIng Ref #60316 • CAS 84696-15-1 • EC 283-634-2. Chức năng công bố: Fragrance, Perfuming. Mô tả kỹ thuật: Zingiber Officinale Extract is an extract of the roots of the Ginger, Zingiber officinalis L., Zingiberaceae.",
    "60316",
    "",
    [
      "CAS 84696-15-1"
    ]
  ]
];

export const COSING_REAL_INGREDIENTS: Ingredient[] = RAW_COSING_TUPLES.map((t) => ({
  id: t[0],
  slug: t[1],
  inciName: t[2],
  viName: t[3],
  aliases: t[13],
  category: t[4],
  activeGroup: t[5],
  benefits: [t[8]],
  potentialRisks: [t[9]],
  irritationLevel: t[6],
  comedogenicRating: t[7],
  evidenceSummary: t[10],
  sources: [
    {
      source: "CosIng",
      reference: t[12] ? `EU CosIng Ref #${t[11]} (${t[12]})` : `EU CosIng Ref #${t[11]}`,
      summary: t[10],
      url: `https://ec.europa.eu/growth/tools-databases/cosing/details/${encodeURIComponent(t[11])}`,
    },
  ],
}));
