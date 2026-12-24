import { VehicleImageRecord } from '../../types/database';

/**
 * Verified multi-angle vehicle photographs curated via DriveIQ Image Studio.
 * Merged permanently from driveiq-registry-2026-12-24.json (19 models, 169 angle records).
 * Runtime edits made in /admin/vehicle-images override these entries per model via registryService.
 */
export const VERIFIED_IMAGES_DB: Record<string, VehicleImageRecord[]> = {
  "model-kia-sorento": [
    {
      "id": "img-model-kia-sorento-hero",
      "vehicleId": "model-kia-sorento",
      "imageType": "front_three_quarter",
      "imageUrl": "https://www.kia.com/content/dam/kia2/in/en/images/our-vehicles/sonetro/showroom/ext/GreyGrilleMesh.png",
      "caption": "Sorento — Primary Hero",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-kia-sorento-rear",
      "vehicleId": "model-kia-sorento",
      "imageType": "rear",
      "imageUrl": "https://ackodrive-prod.ackoassets.com/image/kia/sorento/default/rear.jpg",
      "caption": "Sorento — Rear View",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-kia-sorento-side",
      "vehicleId": "model-kia-sorento",
      "imageType": "side",
      "imageUrl": "https://www.kia.com/content/dam/kia2/in/en/images/our-vehicles/sonetro/showroom/ext/DualPanePanoramicSunroof.png",
      "caption": "Sorento — Side View",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-kia-sorento-interior_dashboard",
      "vehicleId": "model-kia-sorento",
      "imageType": "interior_dashboard",
      "imageUrl": "https://www.kia.com/content/dam/kia2/in/en/blog-images/sorento/Kia_Sorento_1.png",
      "caption": "Sorento — Dashboard",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-kia-sorento-front_seats",
      "vehicleId": "model-kia-sorento",
      "imageType": "front_seats",
      "imageUrl": "https://cdn-s3.autocarindia.com/Kia/sorento/Kia%20Sorento_front%20seat.jpg?w=640&q=75&fm=auto",
      "caption": "Sorento — Front Seats",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-kia-sorento-rear_seats",
      "vehicleId": "model-kia-sorento",
      "imageType": "rear_seats",
      "imageUrl": "https://www.kia.com/content/dam/kia2/in/en/images/our-vehicles/sonetro/showroom/comf/Winge_Headrest.png",
      "caption": "Sorento — Rear Seats",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-kia-sorento-infotainment",
      "vehicleId": "model-kia-sorento",
      "imageType": "infotainment",
      "imageUrl": "https://www.kia.com/content/dam/kia2/in/en/images/our-vehicles/sonetro/showroom/Kia-Ai-Assistance.png",
      "caption": "Sorento — Infotainment",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-kia-sorento-boot_space",
      "vehicleId": "model-kia-sorento",
      "imageType": "boot_space",
      "imageUrl": "https://stimg.cardekho.com/images/expert-review/select-model/20261003_121338/930x620/KIA_Sorento-8520261003_121338.jpg",
      "caption": "Sorento — Boot Space",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    }
  ],
  "model-alto-k10": [
    {
      "id": "img-model-alto-k10-hero",
      "vehicleId": "model-alto-k10",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/127563/alto-k10-exterior-right-front-three-quarter-63.png?isig=0&q=80&q=80",
      "caption": "Alto K10 — Primary Hero",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-alto-k10-front",
      "vehicleId": "model-alto-k10",
      "imageType": "front",
      "imageUrl": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maruti/Alto-K10/10331/1775800207841/front-view-118.jpg",
      "caption": "Alto K10 — Front View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-alto-k10-rear",
      "vehicleId": "model-alto-k10",
      "imageType": "rear",
      "imageUrl": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maruti/Alto-K10/10331/1775800207841/rear-view-119.jpg",
      "caption": "Alto K10 — Rear View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-alto-k10-side",
      "vehicleId": "model-alto-k10",
      "imageType": "side",
      "imageUrl": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maruti/Alto-K10/10331/1775800207841/side-view-(left)-90.jpg",
      "caption": "Alto K10 — Side View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-alto-k10-interior_dashboard",
      "vehicleId": "model-alto-k10",
      "imageType": "interior_dashboard",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/147361/maruti-suzuki-alto-k10-dashboard18.jpeg?isig=0&wm=1&q=75",
      "caption": "Alto K10 — Dashboard",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-alto-k10-front_seats",
      "vehicleId": "model-alto-k10",
      "imageType": "front_seats",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/148285/maruti-suzuki-alto-k10-front-row-seats3.jpeg?isig=0&wm=1&q=75",
      "caption": "Alto K10 — Front Seats",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-alto-k10-rear_seats",
      "vehicleId": "model-alto-k10",
      "imageType": "rear_seats",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/148285/maruti-suzuki-alto-k10-second-row-seats2.jpeg?isig=0&wm=1&q=75",
      "caption": "Alto K10 — Rear Seats",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-alto-k10-infotainment",
      "vehicleId": "model-alto-k10",
      "imageType": "infotainment",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGfSAQCCVGoAAYglk-UNPNMhUx_yERr1QOa9X1yWlgvWa-IzbUrzK-GYg&s=10",
      "caption": "Alto K10 — Infotainment",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-alto-k10-boot_space",
      "vehicleId": "model-alto-k10",
      "imageType": "boot_space",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/148285/maruti-suzuki-alto-k10-open-boot-trunk1.jpeg?isig=0&wm=1&q=75",
      "caption": "Alto K10 — Boot Space",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-s-presso": [
    {
      "id": "img-model-s-presso-hero",
      "vehicleId": "model-s-presso",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/642x336/n/cw/ec/126463/s-presso-exterior-right-front-three-quarter-5.png?isig=0&q=80",
      "caption": "S-Presso — Primary Hero",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-s-presso-front",
      "vehicleId": "model-s-presso",
      "imageType": "front",
      "imageUrl": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maruti/S-Presso/10351/1778822206109/front-view-118.jpg",
      "caption": "S-Presso — Front View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-s-presso-rear",
      "vehicleId": "model-s-presso",
      "imageType": "rear",
      "imageUrl": "https://ackodrive-prod.ackoassets.com/image/maruti-suzuki/s-presso/default/rear.jpg",
      "caption": "S-Presso — Rear View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-s-presso-side",
      "vehicleId": "model-s-presso",
      "imageType": "side",
      "imageUrl": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maruti/S-Presso/10351/1778822206109/side-view-(left)-90.jpg",
      "caption": "S-Presso — Side View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-s-presso-interior_dashboard",
      "vehicleId": "model-s-presso",
      "imageType": "interior_dashboard",
      "imageUrl": "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/40726/s-presso-interior-dashboard.jpeg?q=80",
      "caption": "S-Presso — Dashboard",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-s-presso-front_seats",
      "vehicleId": "model-s-presso",
      "imageType": "front_seats",
      "imageUrl": "https://cdn-s3.autocarindia.com/legacy/cdni/Galleries/20191004052128_Maruti-S-Presso-front-seats.jpg?w=728&q=75&fm=auto",
      "caption": "S-Presso — Front Seats",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-s-presso-rear_seats",
      "vehicleId": "model-s-presso",
      "imageType": "rear_seats",
      "imageUrl": "https://cdn-s3.autocarindia.com/Maruti-Suzuki/S-Presso/GT_02817.JPG?w=640&q=75&fm=auto",
      "caption": "S-Presso — Rear Seats",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-s-presso-infotainment",
      "vehicleId": "model-s-presso",
      "imageType": "infotainment",
      "imageUrl": "https://imgd.aeplcdn.com/664x374/n/cw/ec/40726/s-presso-interior-infotainment-system.jpeg?q=80",
      "caption": "S-Presso — Infotainment",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-s-presso-boot_space",
      "vehicleId": "model-s-presso",
      "imageType": "boot_space",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrcet6859ZAN00_xm_BnA1BH_DCEVkSADZme1xtQnxFkkaiKB6OuidjRM&s=10",
      "caption": "S-Presso — Boot Space",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-celerio": [
    {
      "id": "img-model-celerio-hero",
      "vehicleId": "model-celerio",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/664x374/n/cw/ec/53695/celerio-exterior-right-front-three-quarter-8.png?isig=0&q=80",
      "caption": "Celerio — Primary Hero",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-celerio-front",
      "vehicleId": "model-celerio",
      "imageType": "front",
      "imageUrl": "https://assets.tractorjunction.com/car-junction/images/models/maruti-celerio/exterior/1792403756199-1-maruti-celerio-front_view.webp",
      "caption": "Celerio — Front View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-celerio-rear",
      "vehicleId": "model-celerio",
      "imageType": "rear",
      "imageUrl": "https://media.gadiguide.com/images/suzuki-celerio-rear-0bcf25993bfd.jpg",
      "caption": "Celerio — Rear View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-celerio-side",
      "vehicleId": "model-celerio",
      "imageType": "side",
      "imageUrl": "https://www.marutisuzuki.com/adobe/dynamicmedia/deliver/dm-aid--b92203ab-b436-4c0f-927c-03a8b1192eb2/_025_04_15_13_08_19_Celerio_360_Red_PathTracer_0054.jpg?quality=50&preferwebp=true",
      "caption": "Celerio — Side View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-celerio-interior_dashboard",
      "vehicleId": "model-celerio",
      "imageType": "interior_dashboard",
      "imageUrl": "https://stimg.cardekho.com/images/carinteriorimages/930x620/Maruti/Celerio/10355/1743399919443/dashboard-59.jpg?imwidth=420&impolicy=resize",
      "caption": "Celerio — Dashboard",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-celerio-front_seats",
      "vehicleId": "model-celerio",
      "imageType": "front_seats",
      "imageUrl": "https://cdn-s3.autocarindia.com/legacy/cdni/Reviews/Celerio-front-seats.jpg?w=700&c=0",
      "caption": "Celerio — Front Seats",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-celerio-rear_seats",
      "vehicleId": "model-celerio",
      "imageType": "rear_seats",
      "imageUrl": "https://imgd.aeplcdn.com/310x174/n/cw/ec/53695/celerio-interior-rear-seats-7.jpeg?isig=0&q=80",
      "caption": "Celerio — Rear Seats",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-celerio-infotainment",
      "vehicleId": "model-celerio",
      "imageType": "infotainment",
      "imageUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:0bf9930f-5568-4ba9-9ba0-b3d0a3839882/as/celerio_mob_750x938.png?width=750&id=1&preferwebp=true",
      "caption": "Celerio — Infotainment",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-celerio-boot_space",
      "vehicleId": "model-celerio",
      "imageType": "boot_space",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLYwuQ1I1De6rDTTfFPBbD7_ZrxApelontWcFrc5bzLsawfvvq0rIxatXu&s=10",
      "caption": "Celerio — Boot Space",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-fronx": [
    {
      "id": "img-model-fronx-hero",
      "vehicleId": "model-fronx",
      "imageType": "front_three_quarter",
      "imageUrl": "https://media.zigcdn.com/media/model/2026/Aug/color-img-1785753436-1135610254.jpg",
      "caption": "Fronx — Primary Hero",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-fronx-front",
      "vehicleId": "model-fronx",
      "imageType": "front",
      "imageUrl": "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/130591/fronx-exterior-front-view-88.jpeg?isig=0&q=80",
      "caption": "Fronx — Front View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-fronx-rear",
      "vehicleId": "model-fronx",
      "imageType": "rear",
      "imageUrl": "https://popularmaruti.com/_next/image?url=https%3A%2F%2Fassets.popularmaruti.com%2Fexterior1_11_1_f0720e37be%2Fexterior1_11_1_f0720e37be.jpg&w=3840&q=75",
      "caption": "Fronx — Rear View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-fronx-side",
      "vehicleId": "model-fronx",
      "imageType": "side",
      "imageUrl": "https://imgd.aeplcdn.com/310x174/n/cw/ec/130591/fronx-exterior-right-side-view-31.jpeg?isig=0&q=80",
      "caption": "Fronx — Side View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-fronx-interior_dashboard",
      "vehicleId": "model-fronx",
      "imageType": "interior_dashboard",
      "imageUrl": "https://imgd.aeplcdn.com/310x174/n/cw/ec/130591/fronx-interior-dashboard-8.jpeg?isig=0&q=80",
      "caption": "Fronx — Dashboard",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-fronx-front_seats",
      "vehicleId": "model-fronx",
      "imageType": "front_seats",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/143629/maruti-suzuki-fronx-front-row-seats2.jpeg?isig=0&wm=1&q=75",
      "caption": "Fronx — Front Seats",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-fronx-rear_seats",
      "vehicleId": "model-fronx",
      "imageType": "rear_seats",
      "imageUrl": "https://www.team-bhp.com/sites/default/files/styles/amp_high_res/public/2023-maruti-fronx-53.jpg",
      "caption": "Fronx — Rear Seats",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-fronx-infotainment",
      "vehicleId": "model-fronx",
      "imageType": "infotainment",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/139855/maruti-suzuki-fronx-infotainment-system6.jpeg?isig=0&q=75",
      "caption": "Fronx — Infotainment",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-fronx-boot_space",
      "vehicleId": "model-fronx",
      "imageType": "boot_space",
      "imageUrl": "https://cdn-s3.autocarindia.com/legacy/cdni/ExtraImages/20230409122342_WEB%20AI_32_.jpg?w=728&q=75&fm=auto",
      "caption": "Fronx — Boot Space",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-wagon-r": [
    {
      "id": "img-model-wagon-r-hero",
      "vehicleId": "model-wagon-r",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/112947/wagon-r-exterior-right-front-three-quarter-6.png?isig=0&q=80&q=80",
      "caption": "Wagon R — Primary Hero",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-wagon-r-front",
      "vehicleId": "model-wagon-r",
      "imageType": "front",
      "imageUrl": "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/112947/wagon-r-2022-exterior-front-view.jpeg?isig=0&q=80",
      "caption": "Wagon R — Front View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-wagon-r-rear",
      "vehicleId": "model-wagon-r",
      "imageType": "rear",
      "imageUrl": "https://imgd.aeplcdn.com/1200x900/n/cw/ec/113373/maruti-suzuki-wagon-r-2022-rear-view0.jpeg?isig=0",
      "caption": "Wagon R — Rear View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-wagon-r-side",
      "vehicleId": "model-wagon-r",
      "imageType": "side",
      "imageUrl": "https://www.marutisuzuki.com/adobe/dynamicmedia/deliver/dm-aid--71d108fb-5963-41db-8d3e-679756aac682/_025_04_06_07_58_29_WagonR_360_Red_PathTracer_0054.jpg?preferwebp=true&quality=50",
      "caption": "Wagon R — Side View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-wagon-r-interior_dashboard",
      "vehicleId": "model-wagon-r",
      "imageType": "interior_dashboard",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/135061/maruti-suzuki-wagon-r-dashboard5.jpeg?isig=0&wm=1&q=75",
      "caption": "Wagon R — Dashboard",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-wagon-r-front_seats",
      "vehicleId": "model-wagon-r",
      "imageType": "front_seats",
      "imageUrl": "https://imgd.aeplcdn.com/370x208/n/cw/ec/112947/wagon-r-interior-front-row-seats.jpeg?isig=0&q=80",
      "caption": "Wagon R — Front Seats",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-wagon-r-rear_seats",
      "vehicleId": "model-wagon-r",
      "imageType": "rear_seats",
      "imageUrl": "https://imgd.aeplcdn.com/370x208/n/cw/ec/112947/wagon-r-interior-rear-seats-40.jpeg?isig=0&q=80",
      "caption": "Wagon R — Rear Seats",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-wagon-r-infotainment",
      "vehicleId": "model-wagon-r",
      "imageType": "infotainment",
      "imageUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:b65b4d96-8e85-4fdd-84fb-2c70733b971d/as/smartplay_audio_desk.png?height=1440&width=2560",
      "caption": "Wagon R — Infotainment",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-wagon-r-boot_space",
      "vehicleId": "model-wagon-r",
      "imageType": "boot_space",
      "imageUrl": "https://imgd.aeplcdn.com/310x174/n/cw/ec/112947/wagon-r-interior-bootspace-rear-seat-folded.jpeg?isig=0&q=80",
      "caption": "Wagon R — Boot Space",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-swift": [
    {
      "id": "img-model-swift-hero",
      "vehicleId": "model-swift",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/1200x900/n/cw/ec/159099/swift-exterior-right-front-three-quarter-31.png?isig=0&q=80",
      "caption": "Swift — Primary Hero",
      "sourceUrl": "https://www.marutisuzuki.com/arena/swift",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-swift-front",
      "vehicleId": "model-swift",
      "imageType": "front",
      "imageUrl": "https://ackodrive-prod.ackoassets.com/image/maruti-suzuki/swift/default/swift_front.jpg",
      "caption": "Swift — Front View",
      "sourceUrl": "https://www.marutisuzuki.com/arena/swift",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-swift-rear",
      "vehicleId": "model-swift",
      "imageType": "rear",
      "imageUrl": "https://media.zigcdn.com/media/model/2026/Mar/rear-back-980322020_930x620.jpg",
      "caption": "Swift — Rear View",
      "sourceUrl": "https://www.marutisuzuki.com/arena/swift",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-swift-side",
      "vehicleId": "model-swift",
      "imageType": "side",
      "imageUrl": "https://media.zigcdn.com/media/model/2026/Mar/side-view-951472417_930x620.jpg",
      "caption": "Swift — Side View",
      "sourceUrl": "https://www.marutisuzuki.com/arena/swift",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-swift-interior_dashboard",
      "vehicleId": "model-swift",
      "imageType": "interior_dashboard",
      "imageUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:3f17987d-9843-4c50-8e70-44760c078a1b/as/ECAFE1C9B8F74BD6B84C6F5A8C2DA159.jpg?width=750&id=1&preferwebp=true",
      "caption": "Swift — Dashboard",
      "sourceUrl": "https://www.marutisuzuki.com/arena/swift",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-swift-front_seats",
      "vehicleId": "model-swift",
      "imageType": "front_seats",
      "imageUrl": "https://stimg.cardekho.com/images/carinteriorimages/930x620/Maruti/Swift/9226/1751527516526/door-view-of-driver-seat-51.jpg",
      "caption": "Swift — Front Seats",
      "sourceUrl": "https://www.marutisuzuki.com/arena/swift",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-swift-rear_seats",
      "vehicleId": "model-swift",
      "imageType": "rear_seats",
      "imageUrl": "https://imgd-ct.aeplcdn.com/664x415/n/cw/ec/26742/swift-interior-rear-seats.jpeg?q=80",
      "caption": "Swift — Rear Seats",
      "sourceUrl": "https://www.marutisuzuki.com/arena/swift",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-swift-infotainment",
      "vehicleId": "model-swift",
      "imageType": "infotainment",
      "imageUrl": "https://imgd.aeplcdn.com/310x174/n/cw/ec/159099/swift-interior-infotainment-system-6.jpeg?isig=0&q=80",
      "caption": "Swift — Infotainment",
      "sourceUrl": "https://www.marutisuzuki.com/arena/swift",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-swift-boot_space",
      "vehicleId": "model-swift",
      "imageType": "boot_space",
      "imageUrl": "https://static-cdn.cars24.com/prod/new-car-cms/Maruti-Suzuki/New-Swift/Interior/2024/05/14/57ab3a2b-f035-49c6-a1dc-a98a39d04694-MS-Swift---Blue-EXT-Graded.00_13_00_46.Still092.jpg?w=640&dpr=3&optimize=low&format=auto&quality=50",
      "caption": "Swift — Boot Space",
      "sourceUrl": "https://www.marutisuzuki.com/arena/swift",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-dzire": [
    {
      "id": "img-model-dzire-hero",
      "vehicleId": "model-dzire",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/170173/dzire-exterior-right-front-three-quarter-27.png?isig=0&q=80&q=80",
      "caption": "Dzire — Primary Hero",
      "sourceUrl": "https://www.marutisuzuki.com/arena/dzire",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-dzire-front",
      "vehicleId": "model-dzire",
      "imageType": "front",
      "imageUrl": "https://ackodrive-prod.ackoassets.com/image/maruti-suzuki/dzire/default/front.jpg",
      "caption": "Dzire — Front View",
      "sourceUrl": "https://www.marutisuzuki.com/arena/dzire",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-dzire-rear",
      "vehicleId": "model-dzire",
      "imageType": "rear",
      "imageUrl": "https://media.zigcdn.com/media/model/2026/Aug/rear-view-1852304999_930x620.jpg",
      "caption": "Dzire — Rear View",
      "sourceUrl": "https://www.marutisuzuki.com/arena/dzire",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-dzire-side",
      "vehicleId": "model-dzire",
      "imageType": "side",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw0OZTq_RgxDzYDumLM51DqRUEZfjcuTwJifKW6940MSxLkVAseiCLw7M&s=10",
      "caption": "Dzire — Side View",
      "sourceUrl": "https://www.marutisuzuki.com/arena/dzire",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-dzire-interior_dashboard",
      "vehicleId": "model-dzire",
      "imageType": "interior_dashboard",
      "imageUrl": "https://imgd.aeplcdn.com/310x174/n/cw/ec/170173/dzire-interior-dashboard-6.jpeg?isig=0&q=80",
      "caption": "Dzire — Dashboard",
      "sourceUrl": "https://www.marutisuzuki.com/arena/dzire",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-dzire-front_seats",
      "vehicleId": "model-dzire",
      "imageType": "front_seats",
      "imageUrl": "https://cdn-s3.autocarindia.com/Maruti-Suzuki/Dzire/500_8956.JPG",
      "caption": "Dzire — Front Seats",
      "sourceUrl": "https://www.marutisuzuki.com/arena/dzire",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-dzire-rear_seats",
      "vehicleId": "model-dzire",
      "imageType": "rear_seats",
      "imageUrl": "https://cdn-s3.autocarindia.com/legacy/cdni/Galleries/20241105070423_11%20_3_.jpg?w=728&q=75&fm=auto",
      "caption": "Dzire — Rear Seats",
      "sourceUrl": "https://www.marutisuzuki.com/arena/dzire",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-dzire-infotainment",
      "vehicleId": "model-dzire",
      "imageType": "infotainment",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/164161/infotainment-system1.webp?isig=0&q=75",
      "caption": "Dzire — Infotainment",
      "sourceUrl": "https://www.marutisuzuki.com/arena/dzire",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-dzire-boot_space",
      "vehicleId": "model-dzire",
      "imageType": "boot_space",
      "imageUrl": "https://cdn-s3.autocarindia.com/legacy/cdni/ExtraImages/20241111075122_12%20_5_.jpg",
      "caption": "Dzire — Boot Space",
      "sourceUrl": "https://www.marutisuzuki.com/arena/dzire",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-baleno": [
    {
      "id": "img-model-baleno-hero",
      "vehicleId": "model-baleno",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/1280x720/n/cw/ec/221126/baleno-2026-exterior-right-front-three-quarter-5.png?isig=0&q=80",
      "caption": "Baleno — Primary Hero",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-baleno-front",
      "vehicleId": "model-baleno",
      "imageType": "front",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/221126/baleno-2026-exterior-front-view.jpeg?isig=0&isig=0&wm=1&q=75",
      "caption": "Baleno — Front View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-baleno-rear",
      "vehicleId": "model-baleno",
      "imageType": "rear",
      "imageUrl": "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/221126/baleno-2026-exterior-rear-view-8.jpeg?isig=0&q=80&q=80",
      "caption": "Baleno — Rear View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-baleno-side",
      "vehicleId": "model-baleno",
      "imageType": "side",
      "imageUrl": "https://images.91wheels.com/assets/c_images/gallery/maruti/baleno-facelift/maruti-baleno-facelift-7-1788775868.png?w=850&q=40",
      "caption": "Baleno — Side View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-baleno-interior_dashboard",
      "vehicleId": "model-baleno",
      "imageType": "interior_dashboard",
      "imageUrl": "https://cdn-s3.autocarindia.com/Maruti-Suzuki/Baleno/Maruti_Suzuki_Baleno_Facelift_Interior.jpg",
      "caption": "Baleno — Dashboard",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-baleno-front_seats",
      "vehicleId": "model-baleno",
      "imageType": "front_seats",
      "imageUrl": "https://media.evoindia.com/468812-rgm0747.webp",
      "caption": "Baleno — Front Seats",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-baleno-rear_seats",
      "vehicleId": "model-baleno",
      "imageType": "rear_seats",
      "imageUrl": "https://stimg.cardekho.com/images/cms/carnewsimages/editorimages/6aab9ef53506c.jpg?impolicy=resize&imwidth=420",
      "caption": "Baleno — Rear Seats",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-baleno-infotainment",
      "vehicleId": "model-baleno",
      "imageType": "infotainment",
      "imageUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:00382cdd-c30f-4610-83da-f477abf5544a/as/Fronx_image__smart-play_-mob.jpg?height=1286&width=750&id=1&preferwebp=true",
      "caption": "Baleno — Infotainment",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-baleno-boot_space",
      "vehicleId": "model-baleno",
      "imageType": "boot_space",
      "imageUrl": "https://imgd.aeplcdn.com/600x337/cw/ec/20451/Maruti-Suzuki-Baleno-Boot-Space-58843.jpg?wm=0&q=75",
      "caption": "Baleno — Boot Space",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-brezza": [
    {
      "id": "img-model-brezza-hero",
      "vehicleId": "model-brezza",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/1056x594/n/2i4gfkb_1977566.jpg?q=80",
      "caption": "Brezza — Primary Hero",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-brezza-front",
      "vehicleId": "model-brezza",
      "imageType": "front",
      "imageUrl": "https://cdn-s3.autocarindia.com/Maruti-Suzuki/Brezza/New_Brezza_front.jpg?w=728&q=75&fm=auto",
      "caption": "Brezza — Front View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-brezza-rear",
      "vehicleId": "model-brezza",
      "imageType": "rear",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFWK_kUIZJK7S-xX8S7XuRRcAAL-VGgsRVXrFALsfWyoKIY9c9kxo_SCk&s=10",
      "caption": "Brezza — Rear View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-brezza-side",
      "vehicleId": "model-brezza",
      "imageType": "side",
      "imageUrl": "https://imgd.aeplcdn.com/310x174/n/cw/ec/212741/brezza-exterior-right-side-view-83.jpeg?isig=0&q=80",
      "caption": "Brezza — Side View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-brezza-interior_dashboard",
      "vehicleId": "model-brezza",
      "imageType": "interior_dashboard",
      "imageUrl": "https://stimg.cardekho.com/images/carinteriorimages/930x620/Maruti/Brezza/13709/1785413491001/dashboard-59.jpg?imwidth=420&impolicy=resize",
      "caption": "Brezza — Dashboard",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-brezza-front_seats",
      "vehicleId": "model-brezza",
      "imageType": "front_seats",
      "imageUrl": "https://static-cdn.team-bhp.com/prod/new-car-cms/Maruti_Suzuki_Brezza_interior_2_c3945e163a.png?w=640&dpr=3&optimize=low&format=auto&quality=50",
      "caption": "Brezza — Front Seats",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-brezza-rear_seats",
      "vehicleId": "model-brezza",
      "imageType": "rear_seats",
      "imageUrl": "https://assets.v3cars.com/media/content/937831Rear-Seats.jpg",
      "caption": "Brezza — Rear Seats",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-brezza-infotainment",
      "vehicleId": "model-brezza",
      "imageType": "infotainment",
      "imageUrl": "https://cdn-s3.autocarindia.com/Maruti-Suzuki/Brezza/New_Brezza_360_View_Camera_system.jpg?w=640&q=75&fm=auto",
      "caption": "Brezza — Infotainment",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-brezza-boot_space",
      "vehicleId": "model-brezza",
      "imageType": "boot_space",
      "imageUrl": "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/107543/brezza-interior-bootspace-rear-split-seat-folded.jpeg?isig=0&q=80",
      "caption": "Brezza — Boot Space",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-ertiga": [
    {
      "id": "img-model-ertiga-hero",
      "vehicleId": "model-ertiga",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/664x374/n/c6es93a_1572125.jpg?q=80",
      "caption": "Ertiga — Primary Hero",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-ertiga-front",
      "vehicleId": "model-ertiga",
      "imageType": "front",
      "imageUrl": "https://ackodrive-prod.ackoassets.com/image/maruti-suzuki/ertiga-2022-2025/default/front-view.jpeg",
      "caption": "Ertiga — Front View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-ertiga-rear",
      "vehicleId": "model-ertiga",
      "imageType": "rear",
      "imageUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:ef86da73-d48a-4d35-aced-5cd2f83baba1/as/LED-Tail-Lamps_1440x2560.jpg?height=2560&width=750&id=1&preferwebp=true",
      "caption": "Ertiga — Rear View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-ertiga-side",
      "vehicleId": "model-ertiga",
      "imageType": "side",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBxTbDD5qaS1X9T5o-0uQuKhRBFm7LGY3neXouxhsWkNQ2ganDPRl2u2g&s=10",
      "caption": "Ertiga — Side View",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-ertiga-interior_dashboard",
      "vehicleId": "model-ertiga",
      "imageType": "interior_dashboard",
      "imageUrl": "https://imgd.aeplcdn.com/310x174/n/cw/ec/115777/ertiga-interior-dashboard-12.jpeg?isig=0&q=80",
      "caption": "Ertiga — Dashboard",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-ertiga-front_seats",
      "vehicleId": "model-ertiga",
      "imageType": "front_seats",
      "imageUrl": "https://www.autofurnish.com/cdn/shop/files/2_482d672d-3a4c-44c0-a6a3-b017e0dcb18c.jpg?v=1779713676&width=1445",
      "caption": "Ertiga — Front Seats",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-ertiga-rear_seats",
      "vehicleId": "model-ertiga",
      "imageType": "rear_seats",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/cw/ec/42060/Maruti-Suzuki-Ertiga-Interior-169153.jpg?wm=1&q=75",
      "caption": "Ertiga — Rear Seats",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-ertiga-infotainment",
      "vehicleId": "model-ertiga",
      "imageType": "infotainment",
      "imageUrl": "https://intelliplay.in/cdn/shop/files/Artiga_Before_Mobile.png?v=1789885343&width=3840",
      "caption": "Ertiga — Infotainment",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-ertiga-boot_space",
      "vehicleId": "model-ertiga",
      "imageType": "boot_space",
      "imageUrl": "https://stimg2.cardekho.com/images/carNewsEditorImages/930x620/20181128_155028/22816/maruti0.jpg",
      "caption": "Ertiga — Boot Space",
      "sourceUrl": "https://www.marutisuzuki.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-xl6": [
    {
      "id": "img-model-xl6-hero",
      "vehicleId": "model-xl6",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/115601/xl6-exterior-right-front-three-quarter-13.png?isig=0&q=80&q=80",
      "caption": "XL6 — Primary Hero",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-xl6-front",
      "vehicleId": "model-xl6",
      "imageType": "front",
      "imageUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:51b4288a-bca6-4c5f-bfbc-a8d0be883d46/as/aggressive-design.jpg?width=750&id=1&preferwebp=true",
      "caption": "XL6 — Front View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-xl6-rear",
      "vehicleId": "model-xl6",
      "imageType": "rear",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTYB7gN6gkxxXvMtjwSVRD6-1IW6kxFPkqm36QIHs_xA&s=10",
      "caption": "XL6 — Rear View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-xl6-side",
      "vehicleId": "model-xl6",
      "imageType": "side",
      "imageUrl": "https://cdn.carhp.in/news/fa739e41-53bb-430e-996c-e8f5101649fe.png?format=webp&width=665&q=75",
      "caption": "XL6 — Side View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-xl6-interior_dashboard",
      "vehicleId": "model-xl6",
      "imageType": "interior_dashboard",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/121205/maruti-suzuki-xl6-dashboard11.jpeg?isig=0&q=75",
      "caption": "XL6 — Dashboard",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-xl6-front_seats",
      "vehicleId": "model-xl6",
      "imageType": "front_seats",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsWxIXVvYCvvHtEOTX6afJc4gmrX3YiyXW89OrkeZAmgq43PBIn54y_VQ&s=10",
      "caption": "XL6 — Front Seats",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-xl6-rear_seats",
      "vehicleId": "model-xl6",
      "imageType": "rear_seats",
      "imageUrl": "https://images.autox.com/uploads/2019/08/maruti-suzuki-xl6-rear-seats-500x261.jpg",
      "caption": "XL6 — Rear Seats",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-xl6-infotainment",
      "vehicleId": "model-xl6",
      "imageType": "infotainment",
      "imageUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:edf0c5fc-339c-4833-a77b-1b30dddb823d/as/XL6_mob_MID.png?width=750&id=1&preferwebp=true",
      "caption": "XL6 — Infotainment",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-xl6-boot_space",
      "vehicleId": "model-xl6",
      "imageType": "boot_space",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtPusPviNwIVvpIL7v_2yOlUXmcq6n508xRJ1NQGbGofeT-F8uNxdD1Qg&s=10",
      "caption": "XL6 — Boot Space",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-jimny": [
    {
      "id": "img-model-jimny-hero",
      "vehicleId": "model-jimny",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/664x374/n/cw/ec/45299/jimny-exterior-right-front-three-quarter-23.png?isig=0&q=80",
      "caption": "Jimny — Primary Hero",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-jimny-front",
      "vehicleId": "model-jimny",
      "imageType": "front",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxYZNyAK0flKdujnU01zTUSZs8F0SVySwkq2w2gNScuvjNMZn83WfRv03i&s=10",
      "caption": "Jimny — Front View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-jimny-rear",
      "vehicleId": "model-jimny",
      "imageType": "rear",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZTEuY_Fi3oBg0BvkBKpeZnBknSsCQb8sSn2KkqWVNEg&s=10",
      "caption": "Jimny — Rear View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-jimny-side",
      "vehicleId": "model-jimny",
      "imageType": "side",
      "imageUrl": "https://www.team-bhp.com/forum/attachments/indian-car-scene/2394497d1672111474-maruti-suzuki-jimny-5-door-caught-testing-india-jimnyrevised1.jpg",
      "caption": "Jimny — Side View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-jimny-interior_dashboard",
      "vehicleId": "model-jimny",
      "imageType": "interior_dashboard",
      "imageUrl": "https://stimg.cardekho.com/images/carinteriorimages/930x620/Maruti/Jimny/6182/1782205726931/dashboard-59.jpg?imwidth=420&impolicy=resize",
      "caption": "Jimny — Dashboard",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-jimny-front_seats",
      "vehicleId": "model-jimny",
      "imageType": "front_seats",
      "imageUrl": "https://trimtechnik.net/wp-content/uploads/2025/09/IMG_42051-large.jpg",
      "caption": "Jimny — Front Seats",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-jimny-rear_seats",
      "vehicleId": "model-jimny",
      "imageType": "rear_seats",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-99uxfcke8KIDy8kmSHa-QFUha5gfG4Flgr--9Dmrktq_BaLzR59kuLTm&s=10",
      "caption": "Jimny — Rear Seats",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-jimny-infotainment",
      "vehicleId": "model-jimny",
      "imageType": "infotainment",
      "imageUrl": "https://m.media-amazon.com/images/I/614qTM8jG5L.jpg",
      "caption": "Jimny — Infotainment",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 7
    }
  ],
  "model-grand-vitara": [
    {
      "id": "img-model-grand-vitara-hero",
      "vehicleId": "model-grand-vitara",
      "imageType": "front_three_quarter",
      "imageUrl": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maruti/Grand-Vitara/10508/1779258364618/front-left-side-47.jpg",
      "caption": "Grand Vitara — Primary Hero",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-grand-vitara-front",
      "vehicleId": "model-grand-vitara",
      "imageType": "front",
      "imageUrl": "https://cache4.arabwheels.ae/system/car_generation_pictures/27759/original/Front.?1730101983",
      "caption": "Grand Vitara — Front View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-grand-vitara-rear",
      "vehicleId": "model-grand-vitara",
      "imageType": "rear",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNtxGguQS19trGazKUwxwFJBFJhm5EuZ-wZlUiHhRrGQ&s=10",
      "caption": "Grand Vitara — Rear View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-grand-vitara-side",
      "vehicleId": "model-grand-vitara",
      "imageType": "side",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQug--kjvxHtrseHufvAFTbvFFLmFz6fwwJYQhXf9lJp-HcZtaKlxdNjU&s=10",
      "caption": "Grand Vitara — Side View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-grand-vitara-interior_dashboard",
      "vehicleId": "model-grand-vitara",
      "imageType": "interior_dashboard",
      "imageUrl": "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/123185/grand-vitara-interior-dashboard-2.jpeg?isig=0&q=80",
      "caption": "Grand Vitara — Dashboard",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-grand-vitara-front_seats",
      "vehicleId": "model-grand-vitara",
      "imageType": "front_seats",
      "imageUrl": "https://static-cdn.team-bhp.com/prod/new-car-cms/Maruti_Suzuki_Grand_Vitara_interior_5_f130cdbfcb.png",
      "caption": "Grand Vitara — Front Seats",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-grand-vitara-rear_seats",
      "vehicleId": "model-grand-vitara",
      "imageType": "rear_seats",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc3qKBtdcvWN2_5Dzrye6T2pnJmK89i5xiaijkx3OZ7SQTtwtmOQ8bb1QX&s=10",
      "caption": "Grand Vitara — Rear Seats",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-grand-vitara-infotainment",
      "vehicleId": "model-grand-vitara",
      "imageType": "infotainment",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR79c9qj1ZgUrBCbTyBl9TyiPzxIMVWihNA4wdDAowrVisMkU_hfL_sM-LR&s=10",
      "caption": "Grand Vitara — Infotainment",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-grand-vitara-boot_space",
      "vehicleId": "model-grand-vitara",
      "imageType": "boot_space",
      "imageUrl": "https://www.team-bhp.com/sites/default/files/styles/amp_high_res/public/2022-maruti-grand-vitara-34.jpg",
      "caption": "Grand Vitara — Boot Space",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-invicto": [
    {
      "id": "img-model-invicto-hero",
      "vehicleId": "model-invicto",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/642x336/n/cw/ec/147201/invicto-exterior-right-front-three-quarter-68.png?isig=0&q=80",
      "caption": "Invicto — Primary Hero",
      "sourceUrl": "https://www.nexaexperience.com/invicto",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-invicto-front",
      "vehicleId": "model-invicto",
      "imageType": "front",
      "imageUrl": "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maruti/Invicto/9483/1762858847096/front-left-side-47.jpg",
      "caption": "Invicto — Front View",
      "sourceUrl": "https://www.nexaexperience.com/invicto",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-invicto-rear",
      "vehicleId": "model-invicto",
      "imageType": "rear",
      "imageUrl": "https://images.91wheels.com/assets/c_images/gallery/maruti/invicto/maruti-invicto-5-1766215994.png?w=850&q=40",
      "caption": "Invicto — Rear View",
      "sourceUrl": "https://www.nexaexperience.com/invicto",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-invicto-side",
      "vehicleId": "model-invicto",
      "imageType": "side",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXu1Btaiydfs8Ekwcef0X2RPtbCILvgu76VZrwQA7hrAU30UzBZcvj5w5D&s=10",
      "caption": "Invicto — Side View",
      "sourceUrl": "https://www.nexaexperience.com/invicto",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-invicto-interior_dashboard",
      "vehicleId": "model-invicto",
      "imageType": "interior_dashboard",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/153883/maruti-suzuki-invicto-dashboard1.jpeg?isig=0&q=75",
      "caption": "Invicto — Dashboard",
      "sourceUrl": "https://www.nexaexperience.com/invicto",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-invicto-front_seats",
      "vehicleId": "model-invicto",
      "imageType": "front_seats",
      "imageUrl": "https://www.carandbike.com/_next/image?url=https%3A%2F%2Fimages.mahindrafirstchoice.com%2Fmfc-dms%2Fstock_images%2F663948%2F24EzKlH38rXs01ols3IgKhVnLM3ESwzpn5ZIwqTn.jpg&w=750&q=75",
      "caption": "Invicto — Front Seats",
      "sourceUrl": "https://www.nexaexperience.com/invicto",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-invicto-rear_seats",
      "vehicleId": "model-invicto",
      "imageType": "rear_seats",
      "imageUrl": "https://imgd.aeplcdn.com/310x174/n/cw/ec/147201/invicto-interior-rear-seats-4.jpeg?isig=0&q=80",
      "caption": "Invicto — Rear Seats",
      "sourceUrl": "https://www.nexaexperience.com/invicto",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-invicto-infotainment",
      "vehicleId": "model-invicto",
      "imageType": "infotainment",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrMhW9GzPdT9nV_jUfXNMXYgr-pBNWOmeksuKxXV7x1foxypIeOFcdNHA9&s=10",
      "caption": "Invicto — Infotainment",
      "sourceUrl": "https://www.nexaexperience.com/invicto",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-invicto-boot_space",
      "vehicleId": "model-invicto",
      "imageType": "boot_space",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCoccfUT_z6F84KUl_fgmgiOXmbPufkMSD2ZkSUrz1ObYf0Xmw9Bqz-10&s=10",
      "caption": "Invicto — Boot Space",
      "sourceUrl": "https://www.nexaexperience.com/invicto",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-ciaz": [
    {
      "id": "img-model-ciaz-hero",
      "vehicleId": "model-ciaz",
      "imageType": "front_three_quarter",
      "imageUrl": "https://imgd.aeplcdn.com/664x374/n/cw/ec/48542/ciaz-exterior-right-front-three-quarter-2.png?isig=0&q=80&q=80",
      "caption": "Ciaz — Primary Hero",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-ciaz-front",
      "vehicleId": "model-ciaz",
      "imageType": "front",
      "imageUrl": "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/48542/ciaz-exterior-front-view.jpeg?q=80",
      "caption": "Ciaz — Front View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-ciaz-rear",
      "vehicleId": "model-ciaz",
      "imageType": "rear",
      "imageUrl": "https://imgd.aeplcdn.com/664x374/n/cw/ec/48542/ciaz-exterior-rear-view.jpeg?q=80",
      "caption": "Ciaz — Rear View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-ciaz-side",
      "vehicleId": "model-ciaz",
      "imageType": "side",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8r0Vd_HXRxwwxb0Esr-lhlrNjl8y8L3IzRihIQaM5Vg&s=10",
      "caption": "Ciaz — Side View",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-ciaz-interior_dashboard",
      "vehicleId": "model-ciaz",
      "imageType": "interior_dashboard",
      "imageUrl": "https://cdn-s3.autocarindia.com/legacy/cdni/ExtraImages/20180822063348_Ciaz-petrol-SHVS-dashboard.jpg?w=728&q=75&fm=auto",
      "caption": "Ciaz — Dashboard",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-ciaz-front_seats",
      "vehicleId": "model-ciaz",
      "imageType": "front_seats",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQDVoyvcUbNqGffpg-hFcdQe3QSbhY7MVKKkW6ML-0O6dJvrs0cYQenJsh&s=10",
      "caption": "Ciaz — Front Seats",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-ciaz-rear_seats",
      "vehicleId": "model-ciaz",
      "imageType": "rear_seats",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRqbMna2CDrPnT1ofvuoUj16OIS0Gn1K17gH-Bb5a13YS4LkkNtKr0YhA&s=10",
      "caption": "Ciaz — Rear Seats",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-ciaz-infotainment",
      "vehicleId": "model-ciaz",
      "imageType": "infotainment",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIl14N-hbZeJKpWPJRJ2DQJY_Acxsjk87Eg3Lr0ZXTag&s=10",
      "caption": "Ciaz — Infotainment",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-ciaz-boot_space",
      "vehicleId": "model-ciaz",
      "imageType": "boot_space",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNZPF05Nq_3mz2cz9LsvZ9cPtcsrYHZWeKmxiQsWPoGHdy8k39OkJjP3J0&s=10",
      "caption": "Ciaz — Boot Space",
      "sourceUrl": "https://www.nexaexperience.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-tiago": [
    {
      "id": "img-model-tiago-hero",
      "vehicleId": "model-tiago",
      "imageType": "front_three_quarter",
      "imageUrl": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Tiago/13602/1779960195817/front-left-side-47.jpg",
      "caption": "Tiago — Primary Hero",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-tiago-front",
      "vehicleId": "model-tiago",
      "imageType": "front",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcXsoe2qqIQ8Zt2hvg-prlpVi6qfhIy5hwDoGNBDyrQEOu1R-XxoS5TT0&s=10",
      "caption": "Tiago — Front View",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-tiago-rear",
      "vehicleId": "model-tiago",
      "imageType": "rear",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP9ttkascIi74MF7VtVqUX7rs2celZHJcF5bvfw6_AaMrDiae4dd04g_2G&s=10",
      "caption": "Tiago — Rear View",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-tiago-side",
      "vehicleId": "model-tiago",
      "imageType": "side",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjd6hbJfHZyaHrQ129xUT9GUOs4F5KON82ARyrsDrVgToBUS0Y52KVzAw&s=10",
      "caption": "Tiago — Side View",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-tiago-interior_dashboard",
      "vehicleId": "model-tiago",
      "imageType": "interior_dashboard",
      "imageUrl": "https://imgd.aeplcdn.com/310x174/n/cw/ec/219990/tiago-interior-dashboard-14.jpeg?isig=0&q=80",
      "caption": "Tiago — Dashboard",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-tiago-front_seats",
      "vehicleId": "model-tiago",
      "imageType": "front_seats",
      "imageUrl": "https://cdn-s3.autocarindia.com/Tata/tiago/2026-Tata-Tiago-front-cabin.jpg?w=640&q=75&fm=auto",
      "caption": "Tiago — Front Seats",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-tiago-rear_seats",
      "vehicleId": "model-tiago",
      "imageType": "rear_seats",
      "imageUrl": "https://www.team-bhp.com/sites/default/files/pictures/2026-06/2026_tata_tiago_interior_02-2887680.jpg",
      "caption": "Tiago — Rear Seats",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-tiago-infotainment",
      "vehicleId": "model-tiago",
      "imageType": "infotainment",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/195659/tiago-interior-infotainment-system.jpeg?isig=0&q=75",
      "caption": "Tiago — Infotainment",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-tiago-boot_space",
      "vehicleId": "model-tiago",
      "imageType": "boot_space",
      "imageUrl": "https://imgd.aeplcdn.com/310x174/n/cw/ec/219990/next-gen-tiago-interior-bootspace-49.jpeg?isig=0&q=80",
      "caption": "Tiago — Boot Space",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "third_party_reported",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-tiago-ev": [
    {
      "id": "img-model-tiago-ev-hero",
      "vehicleId": "model-tiago-ev",
      "imageType": "front_three_quarter",
      "imageUrl": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Tiago-EV/13563/1779961723416/front-left-side-47.jpg?imwidth=420&impolicy=resize",
      "caption": "Tiago EV — Primary Hero",
      "sourceUrl": "https://ev.tata.cars/tiago/ev/specifications.html",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-tiago-ev-front",
      "vehicleId": "model-tiago-ev",
      "imageType": "front",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/222758/tiago-ev-exterior-front-view.jpeg?isig=0&wm=1&q=75",
      "caption": "Tiago EV — Front View",
      "sourceUrl": "https://ev.tata.cars/tiago/ev/specifications.html",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-tiago-ev-rear",
      "vehicleId": "model-tiago-ev",
      "imageType": "rear",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs4je2RZbV7X3Ad0wf3p4psZiBFXbvUOMSPd2DUWO4zQ&s=10",
      "caption": "Tiago EV — Rear View",
      "sourceUrl": "https://ev.tata.cars/tiago/ev/specifications.html",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-tiago-ev-side",
      "vehicleId": "model-tiago-ev",
      "imageType": "side",
      "imageUrl": "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/218950/next-gen-tiago-ev-exterior-left-side-view.jpeg?isig=0&q=80&q=80",
      "caption": "Tiago EV — Side View",
      "sourceUrl": "https://ev.tata.cars/tiago/ev/specifications.html",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-tiago-ev-interior_dashboard",
      "vehicleId": "model-tiago-ev",
      "imageType": "interior_dashboard",
      "imageUrl": "https://www.team-bhp.com/sites/default/files/pictures/2026-06/2026_tata_tiago_ev_14-2888471.jpg",
      "caption": "Tiago EV — Dashboard",
      "sourceUrl": "https://ev.tata.cars/tiago/ev/specifications.html",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-tiago-ev-front_seats",
      "vehicleId": "model-tiago-ev",
      "imageType": "front_seats",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsifSFobC8c99c-lgYpgCf9ptBLJ38Gv94Of-rDy38sPNzgfgpn2nGFMM&s=10",
      "caption": "Tiago EV — Front Seats",
      "sourceUrl": "https://ev.tata.cars/tiago/ev/specifications.html",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-tiago-ev-rear_seats",
      "vehicleId": "model-tiago-ev",
      "imageType": "rear_seats",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAxW6KnOmRYS_8QPH0h27P83L8MYMaqu-J1X_8ctHdkw&s=10",
      "caption": "Tiago EV — Rear Seats",
      "sourceUrl": "https://ev.tata.cars/tiago/ev/specifications.html",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-tiago-ev-infotainment",
      "vehicleId": "model-tiago-ev",
      "imageType": "infotainment",
      "imageUrl": "https://imgd.aeplcdn.com/642x361/n/cw/ec/222268/next-gen-tiago-ev-interior-dashboard.jpeg?isig=0&wm=1&q=75",
      "caption": "Tiago EV — Infotainment",
      "sourceUrl": "https://ev.tata.cars/tiago/ev/specifications.html",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-tiago-ev-boot_space",
      "vehicleId": "model-tiago-ev",
      "imageType": "boot_space",
      "imageUrl": "https://ackodrive-prod.ackoassets.com/image/tata/tiago-ev/default/boot-space.jpg",
      "caption": "Tiago EV — Boot Space",
      "sourceUrl": "https://ev.tata.cars/tiago/ev/specifications.html",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 8
    }
  ],
  "model-altroz": [
    {
      "id": "img-model-altroz-hero",
      "vehicleId": "model-altroz",
      "imageType": "front_three_quarter",
      "imageUrl": "https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Altroz/12614/1770888054138/front-left-side-47.jpg?imwidth=420&impolicy=resize",
      "caption": "Altroz — Primary Hero",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "officially_verified",
      "isPrimary": true,
      "sortOrder": 0
    },
    {
      "id": "img-model-altroz-front",
      "vehicleId": "model-altroz",
      "imageType": "front",
      "imageUrl": "https://images.91wheels.com/assets/c_images/gallery/tata/altroz/tata-altroz-0-1766141604.png?w=850&q=40",
      "caption": "Altroz — Front View",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 1
    },
    {
      "id": "img-model-altroz-rear",
      "vehicleId": "model-altroz",
      "imageType": "rear",
      "imageUrl": "https://images.91wheels.com/assets/c_images/gallery/tata/altroz/tata-altroz-1-1766141605.png?w=850&q=40",
      "caption": "Altroz — Rear View",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 2
    },
    {
      "id": "img-model-altroz-side",
      "vehicleId": "model-altroz",
      "imageType": "side",
      "imageUrl": "https://www.dadamotors.com/all/superadmin/carimage4/dune-glow-side-18-removebg-preview.png",
      "caption": "Altroz — Side View",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 3
    },
    {
      "id": "img-model-altroz-interior_dashboard",
      "vehicleId": "model-altroz",
      "imageType": "interior_dashboard",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8oE3RH75FAKvWgC5ya7k4ijDkayMiPQqP6ef8fZ2oAg&s=10",
      "caption": "Altroz — Dashboard",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 4
    },
    {
      "id": "img-model-altroz-front_seats",
      "vehicleId": "model-altroz",
      "imageType": "front_seats",
      "imageUrl": "https://images.91wheels.com/assets/c_images/gallery/tata/altroz/tata-altroz-5-1770123338.jpg?w=850&q=40",
      "caption": "Altroz — Front Seats",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 5
    },
    {
      "id": "img-model-altroz-rear_seats",
      "vehicleId": "model-altroz",
      "imageType": "rear_seats",
      "imageUrl": "https://www.lakshmitata.co.in/assets/images/modelnew/altroz/gallery/rear-seat.png",
      "caption": "Altroz — Rear Seats",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 6
    },
    {
      "id": "img-model-altroz-infotainment",
      "vehicleId": "model-altroz",
      "imageType": "infotainment",
      "imageUrl": "https://cdn-s3.autocarindia.com/Tata/Altroz/_AAB1369.JPG?w=728&q=75&fm=auto",
      "caption": "Altroz — Infotainment",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 7
    },
    {
      "id": "img-model-altroz-boot_space",
      "vehicleId": "model-altroz",
      "imageType": "boot_space",
      "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTp9Yj_A_Lb7dd90_wZ1Uyq9hhhyKe83AiNKxAzIBqs1zJKatR9ZOet2E&s=10",
      "caption": "Altroz — Boot Space",
      "sourceUrl": "https://cars.tatamotors.com",
      "verificationStatus": "officially_verified",
      "isPrimary": false,
      "sortOrder": 8
    }
  ]
};
