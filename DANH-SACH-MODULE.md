# DANH SÁCH MODULE — Mô phỏng dịch tễ

> File này là bản đồ nội dung của dự án: liệt kê mọi khái niệm dịch tễ dự
> kiến mô phỏng, chia theo 9 nhóm, kèm `id` gợi ý và trạng thái. AI dùng file
> này để (a) biết khái niệm nào đã có/chưa có, (b) chọn đúng `group` và đặt
> `id` nhất quán khi tạo module mới, (c) tránh trùng lặp.
>
> Trạng thái: ✅ ready (đã xong) · 🚧 draft (có khung, đang xây) · ⬜ planned (chưa có file)
>
> Khi tạo module mới: lấy `id` gợi ý trong bảng (hoặc đặt id mới theo quy ước
> chữ-thường-nối-gạch-ngang), đặt đúng `group` ghi ở tiêu đề mỗi nhóm, rồi
> thêm id vào manifest.js. Cập nhật trạng thái trong file này sau khi hoàn tất.

---

## 1. measurement — Đo lường dịch tễ cơ bản
`group: 'measurement'`

| TT | Khái niệm | id gợi ý | Trạng thái |
|----|-----------|----------|------------|
| ✅ | Tỷ lệ mới mắc vs hiện mắc (mô hình bể chứa) | `incidence-prevalence` | ready |
| ⬜ | Person-time (thời gian theo dõi khác nhau) | `person-time` | planned |
| ⬜ | Tảng băng bệnh tật & phổ lâm sàng | `disease-iceberg` | planned |
| ⬜ | Chuẩn hóa tỷ lệ theo tuổi (trực tiếp/gián tiếp) | `age-standardization` | planned |

## 2. design — Thiết kế nghiên cứu
`group: 'design'`

| TT | Khái niệm | id gợi ý | Trạng thái |
|----|-----------|----------|------------|
| ⬜ | Kim tự tháp bằng chứng | `evidence-hierarchy` | planned |
| ✅ | Cohort vs Case-control vs Cross-sectional (hướng suy luận) | `study-design-direction` | ready |
| ⬜ | RCT: phân nhóm ngẫu nhiên, che giấu, làm mù | `rct-allocation-blinding` | planned |
| ⬜ | Thiết kế cụm & stepped-wedge | `cluster-stepped-wedge` | planned |
| ⬜ | Nested case-control / case-cohort | `nested-designs` | planned |

## 3. association — Đo lường kết hợp & tác động
`group: 'association'`

| TT | Khái niệm | id gợi ý | Trạng thái |
|----|-----------|----------|------------|
| ✅ | Bảng 2×2: RR, OR, RD, NNT | `two-by-two-measures` | ready |
| ✅ | Số cần điều trị (NNT): RRR vs ARR vs NNT | `number-needed-to-treat` | ready |
| ✅ | RR vs OR — khi nào xấp xỉ, khi nào lệch | `rr-vs-or` | ready |
| ⬜ | Attributable risk & PAF | `attributable-fraction` | planned |

## 4. bias — Sai số hệ thống & nhiễu
`group: 'bias'`

| TT | Khái niệm | id gợi ý | Trạng thái |
|----|-----------|----------|------------|
| ✅ | DAG: nhiễu, trung gian & collider | `dag-confounder-intro` | ready |
| ✅ | Nhiễu vs biến điều biến (confounding vs effect modification) | `confounding-vs-emm` | ready |
| ✅ | Collider bias / Berkson's bias | `collider-bias` | ready |
| ✅ | Sai số chọn mẫu & sai số thông tin (misclassification) | `selection-information-bias` | ready |
| ✅ | Hồi quy về trung bình (regression to the mean) | `regression-to-mean` | ready |

## 5. causal — Suy luận nhân quả nâng cao *(trọng tâm khi mở rộng lên bậc thạc sĩ)*
`group: 'causal'`

| TT | Khái niệm | id gợi ý | Trạng thái |
|----|-----------|----------|------------|
| ✅ | Khung phản thực / potential outcomes | `potential-outcomes` | ready |
| ✅ | Difference-in-Differences & giả định song song xu hướng | `did-parallel-trends` | ready |
| ✅ | Hồi quy gián đoạn (RDD) | `regression-discontinuity` | ready |
| ✅ | Propensity score matching | `propensity-score` | ready |
| ✅ | Biến công cụ (instrumental variable) | `instrumental-variable` | ready |

## 6. screening — Sàng lọc & xét nghiệm chẩn đoán
`group: 'screening'`

| TT | Khái niệm | id gợi ý | Trạng thái |
|----|-----------|----------|------------|
| ✅ | Nghịch lý PPV/NPV theo tỷ lệ hiện mắc | `ppv-npv-prevalence` | ready |
| ✅ | Ma trận nhầm lẫn: độ nhạy/độ đặc hiệu theo ngưỡng | `sensitivity-specificity` | ready |
| ⬜ | Đường cong ROC tương tác | `roc-curve` | planned |
| ⬜ | Lead time bias & length time bias | `screening-biases` | planned |

## 7. outbreak — Điều tra dịch bệnh & mô hình lây truyền
`group: 'outbreak'`

| TT | Khái niệm | id gợi ý | Trạng thái |
|----|-----------|----------|------------|
| ✅ | Đường cong dịch (3 dạng point/continuous/propagated) | `epidemic-curve` | ready |
| ⬜ | Time – Place – Person | `time-place-person` | planned |
| ⬜ | R0 & ngưỡng miễn dịch cộng đồng (mô hình SIR) | `r0-herd-immunity` | planned |

## 8. survival — Phân tích sống còn
`group: 'survival'`

| TT | Khái niệm | id gợi ý | Trạng thái |
|----|-----------|----------|------------|
| ✅ | Kaplan-Meier & censoring | `kaplan-meier-censoring` | ready |
| ✅ | Hazard ratio & giả định tỷ lệ nguy cơ (proportional hazards) | `hazard-ratio-ph` | ready |
| ✅ | Nguy cơ cạnh tranh (competing risks) & CIF | `competing-risks` | ready |
| ✅ | Dữ liệu đa cấp (nested/hierarchical) | `multilevel-data` | ready |

## 9. inference — Nền tảng thống kê suy luận
`group: 'inference'`

| TT | Khái niệm | id gợi ý | Trạng thái |
|----|-----------|----------|------------|
| ✅ | Khoảng tin cậy (mô phỏng lấy mẫu lặp lại) | `confidence-interval` | ready |
| ⬜ | P-value & phân phối null | `pvalue-null` | planned |
| ⬜ | Cỡ mẫu & lực thống kê (power) | `sample-size-power` | planned |

---

## Ưu tiên triển khai gợi ý (MVP)

Năm module tạo hiệu ứng "aha" mạnh nhất và hay bị hiểu sai nhất, nên ưu tiên:
`ppv-npv-prevalence` ✅, `two-by-two-measures` ✅, `dag-confounder-intro`,
`did-parallel-trends`, `kaplan-meier-censoring`.

Đối tượng hiện tại là sinh viên Y khoa & Y tế công cộng năm nhất → ưu tiên
nhóm measurement, association, screening, bias trước. Nhóm causal nâng cao
dành cho giai đoạn mở rộng lên bậc thạc sĩ.
