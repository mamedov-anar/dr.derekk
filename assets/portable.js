/* Dr.Derek: local assets, navigation, accessible controls and contact form. */
(() => {
  'use strict';
  const siteRoot = new URL('../', document.currentScript.src);
  const assetMap = {"/s/instrumentsans/v4/pxicypc9vsFDm051Uf6KVwgkfoSbT2lB.woff2":"assets/fonts/s/instrumentsans/v4/pxicypc9vsFDm051Uf6KVwgkfoSbT2lB.woff2","/s/instrumentsans/v4/pxicypc9vsFDm051Uf6KVwgkfoSbQWlBkm8.woff2":"assets/fonts/s/instrumentsans/v4/pxicypc9vsFDm051Uf6KVwgkfoSbQWlBkm8.woff2","/s/instrumentsans/v4/pxiTypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr0She1YmV.woff2":"assets/fonts/s/instrumentsans/v4/pxiTypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr0She1YmV.woff2","/s/instrumentsans/v4/pxitypc9vsFDm051Uf6KVwgkfoSbSnNPooZAN0lInHGpCWNu2ZGRu3k.woff2":"assets/fonts/s/instrumentsans/v4/pxitypc9vsFDm051Uf6KVwgkfoSbSnNPooZAN0lInHGpCWNu2ZGRu3k.woff2","/s/instrumentsans/v4/pxitypc9vsFDm051Uf6KVwgkfoSbSnNPooZAN0lInHGpCWNu15GR.woff2":"assets/fonts/s/instrumentsans/v4/pxitypc9vsFDm051Uf6KVwgkfoSbSnNPooZAN0lInHGpCWNu15GR.woff2","/s/instrumentserif/v5/jizBRFtNs2ka5fXjeivQ4LroWlx-6zUTjg.woff2":"assets/fonts/s/instrumentserif/v5/jizBRFtNs2ka5fXjeivQ4LroWlx-6zUTjg.woff2","/s/instrumentsans/v4/pxiTypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr0SZe1Q.woff2":"assets/fonts/s/instrumentsans/v4/pxiTypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr0SZe1Q.woff2","/s/instrumentserif/v5/jizBRFtNs2ka5fXjeivQ4LroWlx-6zsTjmbI.woff2":"assets/fonts/s/instrumentserif/v5/jizBRFtNs2ka5fXjeivQ4LroWlx-6zsTjmbI.woff2","/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2":"assets/dr.derekk/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2","/assets/05KsVHGDmqXSBXM4yRZ65P8i0s.woff2":"assets/dr.derekk/assets/05KsVHGDmqXSBXM4yRZ65P8i0s.woff2","/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2":"assets/dr.derekk/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2","/s/instrumentserif/v5/jizHRFtNs2ka5fXjeivQ4LroWlx-6zAjgn7MsNo.woff2":"assets/fonts/s/instrumentserif/v5/jizHRFtNs2ka5fXjeivQ4LroWlx-6zAjgn7MsNo.woff2","/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2":"assets/dr.derekk/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2","/assets/3ZmXbBKToJifDV9gwcifVd1tEY.woff2":"assets/dr.derekk/assets/3ZmXbBKToJifDV9gwcifVd1tEY.woff2","/s/instrumentserif/v5/jizHRFtNs2ka5fXjeivQ4LroWlx-6zAjjH7M.woff2":"assets/fonts/s/instrumentserif/v5/jizHRFtNs2ka5fXjeivQ4LroWlx-6zAjjH7M.woff2","/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2":"assets/dr.derekk/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2","/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2":"assets/dr.derekk/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2","/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2":"assets/dr.derekk/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2","/assets/DOfvtmE1UplCq161m6Hj8CSQYg.woff2":"assets/dr.derekk/assets/DOfvtmE1UplCq161m6Hj8CSQYg.woff2","/assets/867QObYax8ANsfX4TGEVU9YiCM.woff2":"assets/dr.derekk/assets/867QObYax8ANsfX4TGEVU9YiCM.woff2","/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2":"assets/dr.derekk/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2","/assets/5HcVoGak8k5agFJSaKa4floXVu0.woff2":"assets/dr.derekk/assets/5HcVoGak8k5agFJSaKa4floXVu0.woff2","/assets/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2":"assets/dr.derekk/assets/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2","/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2":"assets/dr.derekk/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2","/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2":"assets/dr.derekk/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2","/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2":"assets/dr.derekk/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2","/assets/FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2":"assets/dr.derekk/assets/FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2","/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2":"assets/dr.derekk/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2","/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2":"assets/dr.derekk/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2","/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2":"assets/dr.derekk/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2","/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2":"assets/dr.derekk/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2","/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2":"assets/dr.derekk/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2","/assets/P2Bw01CtL0b9wqygO0sSVogWbo.woff2":"assets/dr.derekk/assets/P2Bw01CtL0b9wqygO0sSVogWbo.woff2","/assets/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2":"assets/dr.derekk/assets/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2","/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2":"assets/dr.derekk/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2","/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2":"assets/dr.derekk/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2","/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2":"assets/dr.derekk/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2","/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2":"assets/dr.derekk/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2","/assets/cugnVhSraaRyANCaUtI5FV17wk.woff2":"assets/dr.derekk/assets/cugnVhSraaRyANCaUtI5FV17wk.woff2","/assets/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2":"assets/dr.derekk/assets/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2","/assets/gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2":"assets/dr.derekk/assets/gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2","/assets/efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2":"assets/dr.derekk/assets/efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2","/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2":"assets/dr.derekk/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2","/assets/X5hj6qzcHUYv7h1390c8Rhm6550.woff2":"assets/dr.derekk/assets/X5hj6qzcHUYv7h1390c8Rhm6550.woff2","/assets/ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2":"assets/dr.derekk/assets/ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2","/assets/b6Y37FthZeALduNqHicBT6FutY.woff2":"assets/dr.derekk/assets/b6Y37FthZeALduNqHicBT6FutY.woff2","/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2":"assets/dr.derekk/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2","/assets/gcnfba68tfm7qAyrWRCf9r34jg.woff2":"assets/dr.derekk/assets/gcnfba68tfm7qAyrWRCf9r34jg.woff2","/assets/mkY5Sgyq51ik0AMrSBwhm9DJg.woff2":"assets/dr.derekk/assets/mkY5Sgyq51ik0AMrSBwhm9DJg.woff2","/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2":"assets/dr.derekk/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2","/assets/rZ5DdENNqIdFTIyQQiP5isO7M.woff2":"assets/dr.derekk/assets/rZ5DdENNqIdFTIyQQiP5isO7M.woff2","/assets/pKRFNWFoZl77qYCAIp84lN1h944.woff2":"assets/dr.derekk/assets/pKRFNWFoZl77qYCAIp84lN1h944.woff2","/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2":"assets/dr.derekk/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2","/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2":"assets/dr.derekk/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2","/assets/vvNSqIj42qeQ2bvCRBIWKHscrc.woff2":"assets/dr.derekk/assets/vvNSqIj42qeQ2bvCRBIWKHscrc.woff2","/assets/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2":"assets/dr.derekk/assets/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2","/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2":"assets/dr.derekk/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2","/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2":"assets/dr.derekk/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2","/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2":"assets/dr.derekk/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2","/images/0d4Rg8dV3ZDw3LOzI7Jo5YnK2c.png?width=1024&height=1024":"assets/dr.derekk/images/0d4Rg8dV3ZDw3LOzI7Jo5YnK2c__q1f654dc50c72.png","/images/0d4Rg8dV3ZDw3LOzI7Jo5YnK2c.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/0d4Rg8dV3ZDw3LOzI7Jo5YnK2c__qc9ba2fb51883.png","/images/3BCpsmPcT1my43C4c3v8Xso.png?scale-down-to=512&":"assets/dr.derekk/images/3BCpsmPcT1my43C4c3v8Xso__qdc8b9ddfd221.png","/images/0d4Rg8dV3ZDw3LOzI7Jo5YnK2c.png?scale-down-to=512&":"assets/dr.derekk/images/0d4Rg8dV3ZDw3LOzI7Jo5YnK2c__qdc8b9ddfd221.png","/images/2clXzvTe3YyUjIBPi6TwSCxLNk.png?scale-down-to=512&":"assets/dr.derekk/images/2clXzvTe3YyUjIBPi6TwSCxLNk__qdc8b9ddfd221.png","/images/0d4Rg8dV3ZDw3LOzI7Jo5YnK2c.png?width=1024&":"assets/dr.derekk/images/0d4Rg8dV3ZDw3LOzI7Jo5YnK2c__qb7cb014be2df.png","/images/3BCpsmPcT1my43C4c3v8Xso.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/3BCpsmPcT1my43C4c3v8Xso__qc9ba2fb51883.png","/images/3xFy083BW300b9IebHXc7GWPok.png?scale-down-to=512&":"assets/dr.derekk/images/3xFy083BW300b9IebHXc7GWPok__qdc8b9ddfd221.png","/images/3xFy083BW300b9IebHXc7GWPok.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/3xFy083BW300b9IebHXc7GWPok__qc9ba2fb51883.png","/images/2clXzvTe3YyUjIBPi6TwSCxLNk.png?width=1024&":"assets/dr.derekk/images/2clXzvTe3YyUjIBPi6TwSCxLNk__qb7cb014be2df.png","/images/3BCpsmPcT1my43C4c3v8Xso.png?width=1024&":"assets/dr.derekk/images/3BCpsmPcT1my43C4c3v8Xso__qb7cb014be2df.png","/images/3BCpsmPcT1my43C4c3v8Xso.png?width=1024&height=1024":"assets/dr.derekk/images/3BCpsmPcT1my43C4c3v8Xso__q1f654dc50c72.png","/images/4XCR3FrLNw42m9XpxydtQDXaws.png?width=250&":"assets/dr.derekk/images/4XCR3FrLNw42m9XpxydtQDXaws__qe368458a8ef8.png","/images/3xFy083BW300b9IebHXc7GWPok.png?width=1024&":"assets/dr.derekk/images/3xFy083BW300b9IebHXc7GWPok__qb7cb014be2df.png","/images/3xFy083BW300b9IebHXc7GWPok.png?width=1024&height=1024":"assets/dr.derekk/images/3xFy083BW300b9IebHXc7GWPok__q1f654dc50c72.png","/images/5i3DDRW4KKzosVYLwS6Hg5qzhxs.png?scale-down-to=512&":"assets/dr.derekk/images/5i3DDRW4KKzosVYLwS6Hg5qzhxs__qdc8b9ddfd221.png","/images/5i3DDRW4KKzosVYLwS6Hg5qzhxs.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/5i3DDRW4KKzosVYLwS6Hg5qzhxs__qc9ba2fb51883.png","/images/5i3DDRW4KKzosVYLwS6Hg5qzhxs.png?width=1024&":"assets/dr.derekk/images/5i3DDRW4KKzosVYLwS6Hg5qzhxs__qb7cb014be2df.png","/images/5xPmAghHPMid3Vblsb9yY90FlQ.png?width=1024&height=1024":"assets/dr.derekk/images/5xPmAghHPMid3Vblsb9yY90FlQ__q1f654dc50c72.png","/images/5xPmAghHPMid3Vblsb9yY90FlQ.png?scale-down-to=512&":"assets/dr.derekk/images/5xPmAghHPMid3Vblsb9yY90FlQ__qdc8b9ddfd221.png","/images/5i3DDRW4KKzosVYLwS6Hg5qzhxs.png?width=1024&height=1024":"assets/dr.derekk/images/5i3DDRW4KKzosVYLwS6Hg5qzhxs__q1f654dc50c72.png","/images/5xPmAghHPMid3Vblsb9yY90FlQ.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/5xPmAghHPMid3Vblsb9yY90FlQ__qc9ba2fb51883.png","/images/5zz4IC0HjXJo5F0AVqdBlZtfT6U.png?width=774&":"assets/dr.derekk/images/5zz4IC0HjXJo5F0AVqdBlZtfT6U__qda2ba1db80a1.png","/images/5xPmAghHPMid3Vblsb9yY90FlQ.png?width=1024&":"assets/dr.derekk/images/5xPmAghHPMid3Vblsb9yY90FlQ__qb7cb014be2df.png","/images/6C8CsUWw9NBHXF4CQH5bxdbvM.png?scale-down-to=512&":"assets/dr.derekk/images/6C8CsUWw9NBHXF4CQH5bxdbvM__qdc8b9ddfd221.png","/images/73NJVgZbjckWYEET6IVOY8s0HBk.png?width=774&":"assets/dr.derekk/images/73NJVgZbjckWYEET6IVOY8s0HBk__qda2ba1db80a1.png","/images/B2PhQIsHhCEYDRay2IPMOPJfnA.png?scale-down-to=512&":"assets/dr.derekk/images/B2PhQIsHhCEYDRay2IPMOPJfnA__qdc8b9ddfd221.png","/images/AOSQi1B4tr86pGzs06SGYDCw.png?width=774&":"assets/dr.derekk/images/AOSQi1B4tr86pGzs06SGYDCw__qda2ba1db80a1.png","/images/9OYedpapAFFKPhZq9gGHkbLAiRc.png?scale-down-to=512&":"assets/dr.derekk/images/9OYedpapAFFKPhZq9gGHkbLAiRc__qdc8b9ddfd221.png","/images/6C8CsUWw9NBHXF4CQH5bxdbvM.png?width=1024&":"assets/dr.derekk/images/6C8CsUWw9NBHXF4CQH5bxdbvM__qb7cb014be2df.png","/images/9OYedpapAFFKPhZq9gGHkbLAiRc.png?width=1024&":"assets/dr.derekk/images/9OYedpapAFFKPhZq9gGHkbLAiRc__qb7cb014be2df.png","/images/ByRe5uCc7rVTIQClratO2d2LEB0.png?scale-down-to=512&":"assets/dr.derekk/images/ByRe5uCc7rVTIQClratO2d2LEB0__qdc8b9ddfd221.png","/images/B2PhQIsHhCEYDRay2IPMOPJfnA.png?width=1024&":"assets/dr.derekk/images/B2PhQIsHhCEYDRay2IPMOPJfnA__qb7cb014be2df.png","/images/ByRe5uCc7rVTIQClratO2d2LEB0.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/ByRe5uCc7rVTIQClratO2d2LEB0__qc9ba2fb51883.png","/images/C5KxxK09oUfLIVat129t2aIOgcA.png?scale-down-to=512&":"assets/dr.derekk/images/C5KxxK09oUfLIVat129t2aIOgcA__qdc8b9ddfd221.png","/images/CAfYseRsXGjbZRLK5Q9ERcDTo.png?scale-down-to=512&":"assets/dr.derekk/images/CAfYseRsXGjbZRLK5Q9ERcDTo__qdc8b9ddfd221.png","/images/ByRe5uCc7rVTIQClratO2d2LEB0.png?width=1024&height=1024":"assets/dr.derekk/images/ByRe5uCc7rVTIQClratO2d2LEB0__q1f654dc50c72.png","/images/ByRe5uCc7rVTIQClratO2d2LEB0.png?width=1024&":"assets/dr.derekk/images/ByRe5uCc7rVTIQClratO2d2LEB0__qb7cb014be2df.png","/images/CAfYseRsXGjbZRLK5Q9ERcDTo.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/CAfYseRsXGjbZRLK5Q9ERcDTo__qc9ba2fb51883.png","/images/C5KxxK09oUfLIVat129t2aIOgcA.png?width=1024&":"assets/dr.derekk/images/C5KxxK09oUfLIVat129t2aIOgcA__qb7cb014be2df.png","/images/FefFUN3wCPZxeXYTdgmomW3JHA.png?width=96&":"assets/dr.derekk/images/FefFUN3wCPZxeXYTdgmomW3JHA__q21fcf787e7a5.png","/images/EsclHu0ihjNTSkgpnX8waPow.png?scale-down-to=512&":"assets/dr.derekk/images/EsclHu0ihjNTSkgpnX8waPow__qdc8b9ddfd221.png","/images/CAfYseRsXGjbZRLK5Q9ERcDTo.png?width=1024&":"assets/dr.derekk/images/CAfYseRsXGjbZRLK5Q9ERcDTo__qb7cb014be2df.png","/images/EsclHu0ihjNTSkgpnX8waPow.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/EsclHu0ihjNTSkgpnX8waPow__qc9ba2fb51883.png","/images/CAfYseRsXGjbZRLK5Q9ERcDTo.png?width=1024&height=1024":"assets/dr.derekk/images/CAfYseRsXGjbZRLK5Q9ERcDTo__q1f654dc50c72.png","/images/EsclHu0ihjNTSkgpnX8waPow.png?width=1024&height=1024":"assets/dr.derekk/images/EsclHu0ihjNTSkgpnX8waPow__q1f654dc50c72.png","/images/FiIKpxVkv94vS0LQWQbns3KUbU.png?width=250&":"assets/dr.derekk/images/FiIKpxVkv94vS0LQWQbns3KUbU__qe368458a8ef8.png","/images/JQhj4DIYN1Rr8hFTbRwGlraR6yI.png?width=250&":"assets/dr.derekk/images/JQhj4DIYN1Rr8hFTbRwGlraR6yI__qe368458a8ef8.png","/images/EsclHu0ihjNTSkgpnX8waPow.png?width=1024&":"assets/dr.derekk/images/EsclHu0ihjNTSkgpnX8waPow__qb7cb014be2df.png","/images/HWWJtTa1mgQEqqnaYTTlgtD0TK0.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/HWWJtTa1mgQEqqnaYTTlgtD0TK0__qc9ba2fb51883.png","/images/HWWJtTa1mgQEqqnaYTTlgtD0TK0.png?width=1024&height=1024":"assets/dr.derekk/images/HWWJtTa1mgQEqqnaYTTlgtD0TK0__q1f654dc50c72.png","/images/HWWJtTa1mgQEqqnaYTTlgtD0TK0.png?scale-down-to=512&":"assets/dr.derekk/images/HWWJtTa1mgQEqqnaYTTlgtD0TK0__qdc8b9ddfd221.png","/images/JswTjukBm0GEEmbddTNi9yk2kM.svg?width=124&":"assets/dr.derekk/images/JswTjukBm0GEEmbddTNi9yk2kM__q232da8bb8f2c.svg","/images/HWWJtTa1mgQEqqnaYTTlgtD0TK0.png?width=1024&":"assets/dr.derekk/images/HWWJtTa1mgQEqqnaYTTlgtD0TK0__qb7cb014be2df.png","/images/Mu4mReIj3QAchVgck4OtC5wjuDc.png?width=250&":"assets/dr.derekk/images/Mu4mReIj3QAchVgck4OtC5wjuDc__qe368458a8ef8.png","/images/Mwh19Jikvv3qYYtKUlShCTnH9Y.png?scale-down-to=512&":"assets/dr.derekk/images/Mwh19Jikvv3qYYtKUlShCTnH9Y__qdc8b9ddfd221.png","/images/K9IuqYRyUxhRrmmNLRgTm0QmELs.png?scale-down-to=512&":"assets/dr.derekk/images/K9IuqYRyUxhRrmmNLRgTm0QmELs__qdc8b9ddfd221.png","/images/Mwh19Jikvv3qYYtKUlShCTnH9Y.png?scale-down-to=1024&":"assets/dr.derekk/images/Mwh19Jikvv3qYYtKUlShCTnH9Y__qb806b054479e.png","/images/UiYALh0wtmR22ukVOhKyTmCWNdo.png":"assets/dr.derekk/images/UiYALh0wtmR22ukVOhKyTmCWNdo.png","/images/MpaCPdy2n1QBUh0EaaQzGR1ug8.png?width=769&":"assets/dr.derekk/images/MpaCPdy2n1QBUh0EaaQzGR1ug8__qbe95f6d02ba5.png","/images/K9IuqYRyUxhRrmmNLRgTm0QmELs.png?width=1024&":"assets/dr.derekk/images/K9IuqYRyUxhRrmmNLRgTm0QmELs__qb7cb014be2df.png","/images/SX2dEyXtTrgdvv0nTPeyWkLhY.png?scale-down-to=512&":"assets/dr.derekk/images/SX2dEyXtTrgdvv0nTPeyWkLhY__qdc8b9ddfd221.png","/images/WnyAX3GJCl1ihDQxykpRBl4aRg.png?scale-down-to=512&":"assets/dr.derekk/images/WnyAX3GJCl1ihDQxykpRBl4aRg__qdc8b9ddfd221.png","/images/Mwh19Jikvv3qYYtKUlShCTnH9Y.png?width=1920&":"assets/dr.derekk/images/Mwh19Jikvv3qYYtKUlShCTnH9Y__qeeeb98f0cb84.png","/images/OkI4g76tgWcFpgD0wJgmLhIHyo.png?scale-down-to=1024&":"assets/dr.derekk/images/OkI4g76tgWcFpgD0wJgmLhIHyo__qb806b054479e.png","/images/SX2dEyXtTrgdvv0nTPeyWkLhY.png?width=1024&":"assets/dr.derekk/images/SX2dEyXtTrgdvv0nTPeyWkLhY__qb7cb014be2df.png","/images/YATUab0Lx080IHHnQkBqTdzYE.png?scale-down-to=512&":"assets/dr.derekk/images/YATUab0Lx080IHHnQkBqTdzYE__qdc8b9ddfd221.png","/images/OkI4g76tgWcFpgD0wJgmLhIHyo.png?width=1023&":"assets/dr.derekk/images/OkI4g76tgWcFpgD0wJgmLhIHyo__qdb3ca0985f45.png","/images/YATUab0Lx080IHHnQkBqTdzYE.png?width=800&":"assets/dr.derekk/images/YATUab0Lx080IHHnQkBqTdzYE__q3f734687aa9d.png","/images/WnyAX3GJCl1ihDQxykpRBl4aRg.png?width=1024&":"assets/dr.derekk/images/WnyAX3GJCl1ihDQxykpRBl4aRg__qb7cb014be2df.png","/images/aYyhxkUcrQ8M5HXMohbXzRWUkyE.png?scale-down-to=512&":"assets/dr.derekk/images/aYyhxkUcrQ8M5HXMohbXzRWUkyE__qdc8b9ddfd221.png","/images/aYyhxkUcrQ8M5HXMohbXzRWUkyE.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/aYyhxkUcrQ8M5HXMohbXzRWUkyE__qc9ba2fb51883.png","/images/d0ve0G4ZE0pInbfpfAkJUpcNt4E.png":"assets/dr.derekk/images/d0ve0G4ZE0pInbfpfAkJUpcNt4E.png","/images/aYyhxkUcrQ8M5HXMohbXzRWUkyE.png?width=1024&":"assets/dr.derekk/images/aYyhxkUcrQ8M5HXMohbXzRWUkyE__qb7cb014be2df.png","/images/aYyhxkUcrQ8M5HXMohbXzRWUkyE.png?width=1024&height=1024":"assets/dr.derekk/images/aYyhxkUcrQ8M5HXMohbXzRWUkyE__q1f654dc50c72.png","/images/c26vTyoNuz76EkBAAjsvL9T4t8.png?scale-down-to=512&":"assets/dr.derekk/images/c26vTyoNuz76EkBAAjsvL9T4t8__qdc8b9ddfd221.png","/images/cxdbyA4zCokR7wXedDVgcgNhXIs.png?scale-down-to=512&":"assets/dr.derekk/images/cxdbyA4zCokR7wXedDVgcgNhXIs__qdc8b9ddfd221.png","/images/cxdbyA4zCokR7wXedDVgcgNhXIs.png?width=800&":"assets/dr.derekk/images/cxdbyA4zCokR7wXedDVgcgNhXIs__q3f734687aa9d.png","/images/e7mESUogApLARF03aeUOiVWvA.png?scale-down-to=512&":"assets/dr.derekk/images/e7mESUogApLARF03aeUOiVWvA__qdc8b9ddfd221.png","/images/c26vTyoNuz76EkBAAjsvL9T4t8.png?width=1024&":"assets/dr.derekk/images/c26vTyoNuz76EkBAAjsvL9T4t8__qb7cb014be2df.png","/images/eAEcgI7xrjHjU4NyqELN2J5fU.png?scale-down-to=512&":"assets/dr.derekk/images/eAEcgI7xrjHjU4NyqELN2J5fU__qdc8b9ddfd221.png","/images/eYk3BV7ER0uqU1mnYmCBoEcC1E.png?scale-down-to=512&":"assets/dr.derekk/images/eYk3BV7ER0uqU1mnYmCBoEcC1E__qdc8b9ddfd221.png","/images/e7mESUogApLARF03aeUOiVWvA.png?width=1024&":"assets/dr.derekk/images/e7mESUogApLARF03aeUOiVWvA__qb7cb014be2df.png","/images/eYk3BV7ER0uqU1mnYmCBoEcC1E.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/eYk3BV7ER0uqU1mnYmCBoEcC1E__qc9ba2fb51883.png","/images/eAEcgI7xrjHjU4NyqELN2J5fU.png?width=800&":"assets/dr.derekk/images/eAEcgI7xrjHjU4NyqELN2J5fU__q3f734687aa9d.png","/images/fGba9717pVLedagUKJQqrtM0ml0.png?scale-down-to=512&":"assets/dr.derekk/images/fGba9717pVLedagUKJQqrtM0ml0__qdc8b9ddfd221.png","/images/jc905AFA313AZ18sZgoWLPwDJk.png?scale-down-to=512&":"assets/dr.derekk/images/jc905AFA313AZ18sZgoWLPwDJk__qdc8b9ddfd221.png","/images/gzucxX0PZemRU2F1AblLr0zXBEc.png?width=96&":"assets/dr.derekk/images/gzucxX0PZemRU2F1AblLr0zXBEc__q21fcf787e7a5.png","/images/eYk3BV7ER0uqU1mnYmCBoEcC1E.png?width=1024&":"assets/dr.derekk/images/eYk3BV7ER0uqU1mnYmCBoEcC1E__qb7cb014be2df.png","/images/juIVPIOlhVmLY4hoxUQpMQuAw.png":"assets/dr.derekk/images/juIVPIOlhVmLY4hoxUQpMQuAw.png","/images/iaMCyA1SUOqyy2XoKJEv68IYfgQ.png?width=774&":"assets/dr.derekk/images/iaMCyA1SUOqyy2XoKJEv68IYfgQ__qda2ba1db80a1.png","/images/kYUO6CnhArtC2eEn3sjsmp3CPA.png":"assets/brand/social-preview.png","/images/jc905AFA313AZ18sZgoWLPwDJk.png?width=1024&":"assets/dr.derekk/images/jc905AFA313AZ18sZgoWLPwDJk__qb7cb014be2df.png","/images/eYk3BV7ER0uqU1mnYmCBoEcC1E.png?width=1024&height=1024":"assets/dr.derekk/images/eYk3BV7ER0uqU1mnYmCBoEcC1E__q1f654dc50c72.png","/images/fGba9717pVLedagUKJQqrtM0ml0.png?width=1024&":"assets/dr.derekk/images/fGba9717pVLedagUKJQqrtM0ml0__qb7cb014be2df.png","/images/mY922oLqjcTHH9P616QCnEgs6A.png?scale-down-to=512&":"assets/dr.derekk/images/mY922oLqjcTHH9P616QCnEgs6A__qdc8b9ddfd221.png","/images/kULwYoxsES8s2KB9h49RKSjk9s.png?width=774&":"assets/dr.derekk/images/kULwYoxsES8s2KB9h49RKSjk9s__qda2ba1db80a1.png","/images/oczqi5PsSecxRlkbvIM2QbZgtI.png?width=250&":"assets/dr.derekk/images/oczqi5PsSecxRlkbvIM2QbZgtI__qe368458a8ef8.png","/images/nbCcA5u4yWLhLN1Jpan7LuLJnT8.png?scale-down-to=512&":"assets/dr.derekk/images/nbCcA5u4yWLhLN1Jpan7LuLJnT8__qdc8b9ddfd221.png","/images/mY922oLqjcTHH9P616QCnEgs6A.png?width=1024&":"assets/dr.derekk/images/mY922oLqjcTHH9P616QCnEgs6A__qb7cb014be2df.png","/images/piwDdd9DFjaIDLrI2xKbC9JRI.png?scale-down-to=512&":"assets/dr.derekk/images/piwDdd9DFjaIDLrI2xKbC9JRI__qdc8b9ddfd221.png","/images/piwDdd9DFjaIDLrI2xKbC9JRI.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/piwDdd9DFjaIDLrI2xKbC9JRI__qc9ba2fb51883.png","/images/piwDdd9DFjaIDLrI2xKbC9JRI.png?width=1024&":"assets/dr.derekk/images/piwDdd9DFjaIDLrI2xKbC9JRI__qb7cb014be2df.png","/images/piwDdd9DFjaIDLrI2xKbC9JRI.png?width=1024&height=1024":"assets/dr.derekk/images/piwDdd9DFjaIDLrI2xKbC9JRI__q1f654dc50c72.png","/images/pxoONv82soTPpnQq8WXRf17FA.png?width=1024&":"assets/dr.derekk/images/pxoONv82soTPpnQq8WXRf17FA__qb7cb014be2df.png","/images/nbCcA5u4yWLhLN1Jpan7LuLJnT8.png?width=1024&":"assets/dr.derekk/images/nbCcA5u4yWLhLN1Jpan7LuLJnT8__qb7cb014be2df.png","/images/pxoONv82soTPpnQq8WXRf17FA.png?scale-down-to=512&":"assets/dr.derekk/images/pxoONv82soTPpnQq8WXRf17FA__qdc8b9ddfd221.png","/images/rrD3UQ4s1g7zorF602uYOUq4uUg.png?scale-down-to=512&":"assets/dr.derekk/images/rrD3UQ4s1g7zorF602uYOUq4uUg__qdc8b9ddfd221.png","/images/rrD3UQ4s1g7zorF602uYOUq4uUg.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/rrD3UQ4s1g7zorF602uYOUq4uUg__qc9ba2fb51883.png","/images/pzbCWDDyThTCxY0kiv6TKOsMHJ0.png?width=774&":"assets/dr.derekk/images/pzbCWDDyThTCxY0kiv6TKOsMHJ0__qda2ba1db80a1.png","/images/rrD3UQ4s1g7zorF602uYOUq4uUg.png?width=1024&":"assets/dr.derekk/images/rrD3UQ4s1g7zorF602uYOUq4uUg__qb7cb014be2df.png","/images/tb3Anwwlhp9w0hDWP4ylndMiLs.png?scale-down-to=512&":"assets/dr.derekk/images/tb3Anwwlhp9w0hDWP4ylndMiLs__qdc8b9ddfd221.png","/images/uejk4yJa54ae43jh4DVpAcy4A.png?scale-down-to=512&":"assets/dr.derekk/images/uejk4yJa54ae43jh4DVpAcy4A__qdc8b9ddfd221.png","/images/uejk4yJa54ae43jh4DVpAcy4A.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/uejk4yJa54ae43jh4DVpAcy4A__qc9ba2fb51883.png","/images/rrD3UQ4s1g7zorF602uYOUq4uUg.png?width=1024&height=1024":"assets/dr.derekk/images/rrD3UQ4s1g7zorF602uYOUq4uUg__q1f654dc50c72.png","/images/qGPuxhMguNv4jn5f35KJ5Yw6B08.svg?width=226&":"assets/dr.derekk/images/qGPuxhMguNv4jn5f35KJ5Yw6B08__qd6f17568eaaf.svg","/images/uejk4yJa54ae43jh4DVpAcy4A.png?width=1024&height=1024":"assets/dr.derekk/images/uejk4yJa54ae43jh4DVpAcy4A__q1f654dc50c72.png","/images/vfFxyasjmgZhaQj9Wqmvxq95hII.png?scale-down-to=512&":"assets/dr.derekk/images/vfFxyasjmgZhaQj9Wqmvxq95hII__qdc8b9ddfd221.png","/images/tb3Anwwlhp9w0hDWP4ylndMiLs.png?width=800&":"assets/dr.derekk/images/tb3Anwwlhp9w0hDWP4ylndMiLs__q3f734687aa9d.png","/images/vrLRcgGgwDlGmTUhT6uo0rZKu8.png?scale-down-to=512&":"assets/dr.derekk/images/vrLRcgGgwDlGmTUhT6uo0rZKu8__qdc8b9ddfd221.png","/sites/3jpERwBiajgcDoozk56hpo/-GVIQfTkNUW1Fk1x1onHomVbWpfcJQ8-Nw6joNjGDIc.C7YVs2bC.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/-GVIQfTkNUW1Fk1x1onHomVbWpfcJQ8-Nw6joNjGDIc.C7YVs2bC.js","/images/uejk4yJa54ae43jh4DVpAcy4A.png?width=1024&":"assets/dr.derekk/images/uejk4yJa54ae43jh4DVpAcy4A__qb7cb014be2df.png","/sites/3jpERwBiajgcDoozk56hpo/A3iOgAeJr.B4HsJ-mh.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/A3iOgAeJr.B4HsJ-mh.js","/sites/3jpERwBiajgcDoozk56hpo/4YFaaXWHZUUsh4fcXVoLm-WJSCoDNy2iDyhqku4igXo.JiJpcIFj.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/4YFaaXWHZUUsh4fcXVoLm-WJSCoDNy2iDyhqku4igXo.JiJpcIFj.js","/images/vrLRcgGgwDlGmTUhT6uo0rZKu8.png?width=1024&":"assets/dr.derekk/images/vrLRcgGgwDlGmTUhT6uo0rZKu8__qb7cb014be2df.png","/sites/3jpERwBiajgcDoozk56hpo/EN94BBGutV-nMwY5V29SpuB1a_oTEU8ysHlnBpOieR8.CK-Q-VZX.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/EN94BBGutV-nMwY5V29SpuB1a_oTEU8ysHlnBpOieR8.CK-Q-VZX.js","/sites/3jpERwBiajgcDoozk56hpo/Oxv8x2Tlc.DTu3Hm_K.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/Oxv8x2Tlc.DTu3Hm_K.js","/images/vfFxyasjmgZhaQj9Wqmvxq95hII.png?width=1024&":"assets/dr.derekk/images/vfFxyasjmgZhaQj9Wqmvxq95hII__qb7cb014be2df.png","/sites/3jpERwBiajgcDoozk56hpo/SLrFxM57o.DpFrMgMQ.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/SLrFxM57o.DpFrMgMQ.js","/sites/3jpERwBiajgcDoozk56hpo/RRs9gDlJTJ_mVtXSfOLzbkCdo5L9kWxbIPDrrUAZVJ4.BAnRLAmr.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/RRs9gDlJTJ_mVtXSfOLzbkCdo5L9kWxbIPDrrUAZVJ4.BAnRLAmr.js","/sites/3jpERwBiajgcDoozk56hpo/JGrd_eiLowvdCHh8nPwQvpE-QKSMDDuMxGXjWviBcxg.Bm7vhCqM.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/JGrd_eiLowvdCHh8nPwQvpE-QKSMDDuMxGXjWviBcxg.Bm7vhCqM.js","/sites/3jpERwBiajgcDoozk56hpo/LtLcokkL6.CPfy0igJ.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/LtLcokkL6.CPfy0igJ.js","/sites/3jpERwBiajgcDoozk56hpo/XvDQYR5Gn.BRaww6_L.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/XvDQYR5Gn.BRaww6_L.js","/sites/3jpERwBiajgcDoozk56hpo/augiA20Il.ZJI3mJ0u.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/augiA20Il.ZJI3mJ0u.js","/sites/3jpERwBiajgcDoozk56hpo/UPVhgwxS9.B779geJj.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/UPVhgwxS9.B779geJj.js","/sites/3jpERwBiajgcDoozk56hpo/YgJBP6HuF.DgBeD8p1.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/YgJBP6HuF.DgBeD8p1.js","/sites/3jpERwBiajgcDoozk56hpo/dVNiWCait.CJzBLeV0.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/dVNiWCait.CJzBLeV0.js","/sites/3jpERwBiajgcDoozk56hpo/k0Lzj0_V6.BQS_2-qV.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/k0Lzj0_V6.BQS_2-qV.js","/sites/3jpERwBiajgcDoozk56hpo/ld2W7YdMT.CXagHhqJ.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/ld2W7YdMT.CXagHhqJ.js","/sites/3jpERwBiajgcDoozk56hpo/g6LmOAIEQ.Cwk1H13S.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/g6LmOAIEQ.Cwk1H13S.js","/sites/3jpERwBiajgcDoozk56hpo/framer.CxHSQH6w.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/framer.CxHSQH6w.js","/sites/3jpERwBiajgcDoozk56hpo/pSxy4F4VR.D7E7T303.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/pSxy4F4VR.D7E7T303.js","/sites/3jpERwBiajgcDoozk56hpo/loNNOxt6lcdhGo6qsY_UUPf4O3b0KYrHy6kA1ZgoUsI.CRY1CCMy.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/loNNOxt6lcdhGo6qsY_UUPf4O3b0KYrHy6kA1ZgoUsI.CRY1CCMy.js","/sites/3jpERwBiajgcDoozk56hpo/psfGMHXrQNDy7QQR-V1MKBEhvjR5x8LJRAKPfKMQhw0.Cv36tcBv.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/psfGMHXrQNDy7QQR-V1MKBEhvjR5x8LJRAKPfKMQhw0.Cv36tcBv.js","/sites/3jpERwBiajgcDoozk56hpo/motion.Dc2aXs1x.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/motion.Dc2aXs1x.js","/sites/3jpERwBiajgcDoozk56hpo/qHC212U3r.BdqxcVqr.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/qHC212U3r.BdqxcVqr.js","/sites/3jpERwBiajgcDoozk56hpo/qXZHf8wBR.z4sQPA0a.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/qXZHf8wBR.z4sQPA0a.js","/sites/3jpERwBiajgcDoozk56hpo/script_main.LLxlMnGa.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/script_main.LLxlMnGa.js","/sites/3jpERwBiajgcDoozk56hpo/rmfq6NAx4.FMTeWRV2.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/rmfq6NAx4.FMTeWRV2.js","/sites/3jpERwBiajgcDoozk56hpo/rolldown-runtime.hBrq4iGT.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/rolldown-runtime.hBrq4iGT.js","/sites/3jpERwBiajgcDoozk56hpo/react.CuwjDPPn.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/react.CuwjDPPn.js","/sites/3jpERwBiajgcDoozk56hpo/searchIndex-S7AoYXM5NxWV.json":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/searchIndex-S7AoYXM5NxWV.json","/third-party-assets/fontshare/wf/3RZHWSNONLLWJK3RLPEKUZOMM56GO4LJ/BPDRY7AHVI3MCDXXVXTQQ76H3UXA63S3/SB2OEB6IKZPRR6JT4GFJ2TFT6HBB6AZN.woff2":"assets/dr.derekk/third-party-assets/fontshare/wf/3RZHWSNONLLWJK3RLPEKUZOMM56GO4LJ/BPDRY7AHVI3MCDXXVXTQQ76H3UXA63S3/SB2OEB6IKZPRR6JT4GFJ2TFT6HBB6AZN.woff2","/sites/3jpERwBiajgcDoozk56hpo/shared-lib.BrY62Mbm.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/shared-lib.BrY62Mbm.js","/sites/3jpERwBiajgcDoozk56hpo/searchIndex-fpXSjSAOxCdr.json":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/searchIndex-fpXSjSAOxCdr.json","/sites/3jpERwBiajgcDoozk56hpo/trnTNE0xM.EldekONV.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/trnTNE0xM.EldekONV.js","/sites/3jpERwBiajgcDoozk56hpo/wejWbW0PA.BmCs7wkm.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/wejWbW0PA.BmCs7wkm.js","/sites/3jpERwBiajgcDoozk56hpo/x4HNbppQ6.DKQ7EDUB.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/x4HNbppQ6.DKQ7EDUB.js","/sites/3jpERwBiajgcDoozk56hpo/xit0E0FqF.Fh7_3584.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/xit0E0FqF.Fh7_3584.js","/s/instrumentsans/v4/pxigypc9vsFDm051Uf6KVwgkfoSbSnNPooZAN0lInHGpCWNE27lgU-XJojENuu-2kywN2u7YUwU.woff2":"assets/fonts/s/instrumentsans/v4/pxigypc9vsFDm051Uf6KVwgkfoSbSnNPooZAN0lInHGpCWNE27lgU-XJojENuu-2kywN2u7YUwU.woff2","/s/instrumentsans/v4/pxigypc9vsFDm051Uf6KVwgkfoSbSnNPooZAN0lInHGpCWNE27lgU-XJojENugixkywN2u7YUwU.woff2":"assets/fonts/s/instrumentsans/v4/pxigypc9vsFDm051Uf6KVwgkfoSbSnNPooZAN0lInHGpCWNE27lgU-XJojENugixkywN2u7YUwU.woff2","/s/instrumentsans/v4/pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npST3-QfwmS0v3_7Y.woff2":"assets/fonts/s/instrumentsans/v4/pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npST3-QfwmS0v3_7Y.woff2","/s/instrumentsans/v4/pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npSQi_gfwmS0v3_7Y.woff2":"assets/fonts/s/instrumentsans/v4/pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npSQi_gfwmS0v3_7Y.woff2","/s/instrumentserif/v5/jizBRFtNs2ka5fXjeivQ4LroWlx-2zcZj1bIkNo.woff2":"assets/fonts/s/instrumentserif/v5/jizBRFtNs2ka5fXjeivQ4LroWlx-2zcZj1bIkNo.woff2","/s/instrumentsans/v4/pxicypc9vsFDm051Uf6KVwgkfoSrTWNAom-wpw.woff2":"assets/fonts/s/instrumentsans/v4/pxicypc9vsFDm051Uf6KVwgkfoSrTWNAom-wpw.woff2","/s/instrumentsans/v4/pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npSTF-QfwmS0v3_7Y.woff2":"assets/fonts/s/instrumentsans/v4/pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npSTF-QfwmS0v3_7Y.woff2","/s/instrumentserif/v5/jizHRFtNs2ka5fXjeivQ4LroWlx-6zATjnTNgNq55w.woff2":"assets/fonts/s/instrumentserif/v5/jizHRFtNs2ka5fXjeivQ4LroWlx-6zATjnTNgNq55w.woff2","/assets/d0ve0G4ZE0pInbfpfAkJUpcNt4E.png":"assets/dr.derekk/assets/d0ve0G4ZE0pInbfpfAkJUpcNt4E.png","/assets/kYUO6CnhArtC2eEn3sjsmp3CPA.png":"assets/dr.derekk/assets/kYUO6CnhArtC2eEn3sjsmp3CPA.png","/images/11KSGbIZoRSg4pjdnUoif6MKHI.svg?arrow=right":"assets/dr.derekk/images/11KSGbIZoRSg4pjdnUoif6MKHI__q769213517c64.svg","/images/2clXzvTe3YyUjIBPi6TwSCxLNk.png?width=1024&height=1024":"assets/dr.derekk/images/2clXzvTe3YyUjIBPi6TwSCxLNk__q1f654dc50c72.png","/images/2clXzvTe3YyUjIBPi6TwSCxLNk.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/2clXzvTe3YyUjIBPi6TwSCxLNk__qc9ba2fb51883.png","/images/4XCR3FrLNw42m9XpxydtQDXaws.png?width=250&height=250":"assets/dr.derekk/images/4XCR3FrLNw42m9XpxydtQDXaws__qae99f0b6b791.png","/images/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg?arrow=left":"assets/dr.derekk/images/6tTbkXggWgQCAJ4DO2QEdXXmgM__qdc4be83f5735.svg","/images/5zz4IC0HjXJo5F0AVqdBlZtfT6U.png?width=774&height=788":"assets/dr.derekk/images/5zz4IC0HjXJo5F0AVqdBlZtfT6U__qb34004e38701.png","/images/6C8CsUWw9NBHXF4CQH5bxdbvM.png?width=1024&height=1024":"assets/dr.derekk/images/6C8CsUWw9NBHXF4CQH5bxdbvM__q1f654dc50c72.png","/images/6C8CsUWw9NBHXF4CQH5bxdbvM.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/6C8CsUWw9NBHXF4CQH5bxdbvM__qc9ba2fb51883.png","/images/9OYedpapAFFKPhZq9gGHkbLAiRc.png?width=1024&height=1024":"assets/dr.derekk/images/9OYedpapAFFKPhZq9gGHkbLAiRc__q1f654dc50c72.png","/images/FefFUN3wCPZxeXYTdgmomW3JHA.png?width=96&height=96":"assets/dr.derekk/images/FefFUN3wCPZxeXYTdgmomW3JHA__qe62fec8238c5.png","/images/73NJVgZbjckWYEET6IVOY8s0HBk.png?width=774&height=788":"assets/dr.derekk/images/73NJVgZbjckWYEET6IVOY8s0HBk__qb34004e38701.png","/images/9OYedpapAFFKPhZq9gGHkbLAiRc.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/9OYedpapAFFKPhZq9gGHkbLAiRc__qc9ba2fb51883.png","/images/JswTjukBm0GEEmbddTNi9yk2kM.svg?width=124&height=31":"assets/dr.derekk/images/JswTjukBm0GEEmbddTNi9yk2kM__q2cc2eda10c3b.svg","/images/JQhj4DIYN1Rr8hFTbRwGlraR6yI.png?width=250&height=250":"assets/dr.derekk/images/JQhj4DIYN1Rr8hFTbRwGlraR6yI__qae99f0b6b791.png","/images/AOSQi1B4tr86pGzs06SGYDCw.png?width=774&height=788":"assets/dr.derekk/images/AOSQi1B4tr86pGzs06SGYDCw__qb34004e38701.png","/images/C5KxxK09oUfLIVat129t2aIOgcA.png?width=1024&height=1024":"assets/dr.derekk/images/C5KxxK09oUfLIVat129t2aIOgcA__q1f654dc50c72.png","/images/K9IuqYRyUxhRrmmNLRgTm0QmELs.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/K9IuqYRyUxhRrmmNLRgTm0QmELs__qc9ba2fb51883.png","/images/K9IuqYRyUxhRrmmNLRgTm0QmELs.png?width=1024&height=1024":"assets/dr.derekk/images/K9IuqYRyUxhRrmmNLRgTm0QmELs__q1f654dc50c72.png","/images/Mu4mReIj3QAchVgck4OtC5wjuDc.png?width=250&height=250":"assets/dr.derekk/images/Mu4mReIj3QAchVgck4OtC5wjuDc__qae99f0b6b791.png","/images/MpaCPdy2n1QBUh0EaaQzGR1ug8.png?width=769&height=842":"assets/dr.derekk/images/MpaCPdy2n1QBUh0EaaQzGR1ug8__q061acf0a7635.png","/images/Mwh19Jikvv3qYYtKUlShCTnH9Y.png?scale-down-to=512&width=1920&height=1920":"assets/dr.derekk/images/Mwh19Jikvv3qYYtKUlShCTnH9Y__qc8ecdd744259.png","/images/B2PhQIsHhCEYDRay2IPMOPJfnA.png?width=1024&height=1024":"assets/dr.derekk/images/B2PhQIsHhCEYDRay2IPMOPJfnA__q1f654dc50c72.png","/images/Mwh19Jikvv3qYYtKUlShCTnH9Y.png?width=1920&height=1920":"assets/dr.derekk/images/Mwh19Jikvv3qYYtKUlShCTnH9Y__q01987e7fd6b0.png","/images/B2PhQIsHhCEYDRay2IPMOPJfnA.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/B2PhQIsHhCEYDRay2IPMOPJfnA__qc9ba2fb51883.png","/images/FiIKpxVkv94vS0LQWQbns3KUbU.png?width=250&height=250":"assets/dr.derekk/images/FiIKpxVkv94vS0LQWQbns3KUbU__qae99f0b6b791.png","/images/OkI4g76tgWcFpgD0wJgmLhIHyo.png?width=1023&height=1415":"assets/dr.derekk/images/OkI4g76tgWcFpgD0wJgmLhIHyo__q8ac681c36cd0.png","/images/Mwh19Jikvv3qYYtKUlShCTnH9Y.png?scale-down-to=1024&width=1920&height=1920":"assets/dr.derekk/images/Mwh19Jikvv3qYYtKUlShCTnH9Y__q9a78d285ba9d.png","/images/SX2dEyXtTrgdvv0nTPeyWkLhY.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/SX2dEyXtTrgdvv0nTPeyWkLhY__qc9ba2fb51883.png","/images/C5KxxK09oUfLIVat129t2aIOgcA.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/C5KxxK09oUfLIVat129t2aIOgcA__qc9ba2fb51883.png","/images/SX2dEyXtTrgdvv0nTPeyWkLhY.png?width=1024&height=1024":"assets/dr.derekk/images/SX2dEyXtTrgdvv0nTPeyWkLhY__q1f654dc50c72.png","/images/WnyAX3GJCl1ihDQxykpRBl4aRg.png?width=1024&height=1024":"assets/dr.derekk/images/WnyAX3GJCl1ihDQxykpRBl4aRg__q1f654dc50c72.png","/images/OkI4g76tgWcFpgD0wJgmLhIHyo.png?scale-down-to=1024&width=1023&height=1415":"assets/dr.derekk/images/OkI4g76tgWcFpgD0wJgmLhIHyo__q88a18c1dee7b.png","/images/YATUab0Lx080IHHnQkBqTdzYE.png?scale-down-to=512&width=800&height=800":"assets/dr.derekk/images/YATUab0Lx080IHHnQkBqTdzYE__q1b356668720b.png","/images/cxdbyA4zCokR7wXedDVgcgNhXIs.png?scale-down-to=512&width=800&height=800":"assets/dr.derekk/images/cxdbyA4zCokR7wXedDVgcgNhXIs__q1b356668720b.png","/images/c26vTyoNuz76EkBAAjsvL9T4t8.png?width=1024&height=1024":"assets/dr.derekk/images/c26vTyoNuz76EkBAAjsvL9T4t8__q1f654dc50c72.png","/images/WnyAX3GJCl1ihDQxykpRBl4aRg.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/WnyAX3GJCl1ihDQxykpRBl4aRg__qc9ba2fb51883.png","/images/c26vTyoNuz76EkBAAjsvL9T4t8.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/c26vTyoNuz76EkBAAjsvL9T4t8__qc9ba2fb51883.png","/images/eAEcgI7xrjHjU4NyqELN2J5fU.png?scale-down-to=512&width=800&height=800":"assets/dr.derekk/images/eAEcgI7xrjHjU4NyqELN2J5fU__q1b356668720b.png","/images/cxdbyA4zCokR7wXedDVgcgNhXIs.png?width=800&height=800":"assets/dr.derekk/images/cxdbyA4zCokR7wXedDVgcgNhXIs__q3cce5210d8c9.png","/images/e7mESUogApLARF03aeUOiVWvA.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/e7mESUogApLARF03aeUOiVWvA__qc9ba2fb51883.png","/images/eAEcgI7xrjHjU4NyqELN2J5fU.png?width=800&height=800":"assets/dr.derekk/images/eAEcgI7xrjHjU4NyqELN2J5fU__q3cce5210d8c9.png","/images/gzucxX0PZemRU2F1AblLr0zXBEc.png?width=96&height=96":"assets/dr.derekk/images/gzucxX0PZemRU2F1AblLr0zXBEc__qe62fec8238c5.png","/images/e7mESUogApLARF03aeUOiVWvA.png?width=1024&height=1024":"assets/dr.derekk/images/e7mESUogApLARF03aeUOiVWvA__q1f654dc50c72.png","/images/jc905AFA313AZ18sZgoWLPwDJk.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/jc905AFA313AZ18sZgoWLPwDJk__qc9ba2fb51883.png","/images/fGba9717pVLedagUKJQqrtM0ml0.png?width=1024&height=1024":"assets/dr.derekk/images/fGba9717pVLedagUKJQqrtM0ml0__q1f654dc50c72.png","/images/kULwYoxsES8s2KB9h49RKSjk9s.png?width=774&height=788":"assets/dr.derekk/images/kULwYoxsES8s2KB9h49RKSjk9s__qb34004e38701.png","/images/nbCcA5u4yWLhLN1Jpan7LuLJnT8.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/nbCcA5u4yWLhLN1Jpan7LuLJnT8__qc9ba2fb51883.png","/images/mY922oLqjcTHH9P616QCnEgs6A.png?width=1024&height=1024":"assets/dr.derekk/images/mY922oLqjcTHH9P616QCnEgs6A__q1f654dc50c72.png","/images/oczqi5PsSecxRlkbvIM2QbZgtI.png?width=250&height=250":"assets/dr.derekk/images/oczqi5PsSecxRlkbvIM2QbZgtI__qae99f0b6b791.png","/images/nbCcA5u4yWLhLN1Jpan7LuLJnT8.png?width=1024&height=1024":"assets/dr.derekk/images/nbCcA5u4yWLhLN1Jpan7LuLJnT8__q1f654dc50c72.png","/images/pxoONv82soTPpnQq8WXRf17FA.png?width=1024&height=1024":"assets/dr.derekk/images/pxoONv82soTPpnQq8WXRf17FA__q1f654dc50c72.png","/images/pzbCWDDyThTCxY0kiv6TKOsMHJ0.png?width=774&height=788":"assets/dr.derekk/images/pzbCWDDyThTCxY0kiv6TKOsMHJ0__qb34004e38701.png","/images/tb3Anwwlhp9w0hDWP4ylndMiLs.png?scale-down-to=512&width=800&height=800":"assets/dr.derekk/images/tb3Anwwlhp9w0hDWP4ylndMiLs__q1b356668720b.png","/images/tb3Anwwlhp9w0hDWP4ylndMiLs.png?width=800&height=800":"assets/dr.derekk/images/tb3Anwwlhp9w0hDWP4ylndMiLs__q3cce5210d8c9.png","/images/vfFxyasjmgZhaQj9Wqmvxq95hII.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/vfFxyasjmgZhaQj9Wqmvxq95hII__qc9ba2fb51883.png","/images/vfFxyasjmgZhaQj9Wqmvxq95hII.png?width=1024&height=1024":"assets/dr.derekk/images/vfFxyasjmgZhaQj9Wqmvxq95hII__q1f654dc50c72.png","/images/vrLRcgGgwDlGmTUhT6uo0rZKu8.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/vrLRcgGgwDlGmTUhT6uo0rZKu8__qc9ba2fb51883.png","/images/vrLRcgGgwDlGmTUhT6uo0rZKu8.png?width=1024&height=1024":"assets/dr.derekk/images/vrLRcgGgwDlGmTUhT6uo0rZKu8__q1f654dc50c72.png","/images/yV83lqLHSvONT7rHKQmxIqAvs.png?width=512&height=341":"assets/dr.derekk/images/yV83lqLHSvONT7rHKQmxIqAvs__q6b3642897b05.png","/images/YATUab0Lx080IHHnQkBqTdzYE.png?width=800&height=800":"assets/dr.derekk/images/YATUab0Lx080IHHnQkBqTdzYE__q3cce5210d8c9.png","/modules/nQ1dLk0Vg2CnGd6jfr8i/h7DCIIEFR5MFY9FZlcEO/rmfq6NAx4.js":"assets/dr.derekk/modules/nQ1dLk0Vg2CnGd6jfr8i/h7DCIIEFR5MFY9FZlcEO/rmfq6NAx4.js","/images/fGba9717pVLedagUKJQqrtM0ml0.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/fGba9717pVLedagUKJQqrtM0ml0__qc9ba2fb51883.png","/images/jc905AFA313AZ18sZgoWLPwDJk.png?width=1024&height=1024":"assets/dr.derekk/images/jc905AFA313AZ18sZgoWLPwDJk__q1f654dc50c72.png","/images/mY922oLqjcTHH9P616QCnEgs6A.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/mY922oLqjcTHH9P616QCnEgs6A__qc9ba2fb51883.png","/sites/3jpERwBiajgcDoozk56hpo/LpLvjTVjmN4_9Lkno72FP71T1omrhxTdHehaMxKlUBk.CJEEaUZW.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/LpLvjTVjmN4_9Lkno72FP71T1omrhxTdHehaMxKlUBk.CJEEaUZW.js","/sites/3jpERwBiajgcDoozk56hpo/fontshare-4THNDPMZ.DgFrsCWO.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/fontshare-4THNDPMZ.DgFrsCWO.js","/modules/3jCvwyuebaXDvb64jCXI/1EftxpmXPU7HeyQajz4R/UPVhgwxS9.js":"assets/dr.derekk/modules/3jCvwyuebaXDvb64jCXI/1EftxpmXPU7HeyQajz4R/UPVhgwxS9.js","/sites/3jpERwBiajgcDoozk56hpo/framer-font-45AI7UCZ.BnPqI94C.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/framer-font-45AI7UCZ.BnPqI94C.js","/sites/3jpERwBiajgcDoozk56hpo/google-3FCAKCAC.DFsZFEGE.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/google-3FCAKCAC.DFsZFEGE.js","/sites/3jpERwBiajgcDoozk56hpo/google-3SZHWBC6.BFSQmFG2.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/google-3SZHWBC6.BFSQmFG2.js","/sites/3jpERwBiajgcDoozk56hpo/google-GXDJLGJB.DYjnKPyR.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/google-GXDJLGJB.DYjnKPyR.js","/sites/3jpERwBiajgcDoozk56hpo/tkyRqqT-9us72w6OLzwArBusnyB_Du4-dGktLm4KB9k.DKwEbqDh.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/tkyRqqT-9us72w6OLzwArBusnyB_Du4-dGktLm4KB9k.DKwEbqDh.js","/sites/3jpERwBiajgcDoozk56hpo/fontshare-O22OBJ3D.8zn96sUW.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/fontshare-O22OBJ3D.8zn96sUW.js","/images/iaMCyA1SUOqyy2XoKJEv68IYfgQ.png?width=774&height=788":"assets/dr.derekk/images/iaMCyA1SUOqyy2XoKJEv68IYfgQ__qb34004e38701.png","/images/pxoONv82soTPpnQq8WXRf17FA.png?scale-down-to=512&width=1024&height=1024":"assets/dr.derekk/images/pxoONv82soTPpnQq8WXRf17FA__qc9ba2fb51883.png","/images/qGPuxhMguNv4jn5f35KJ5Yw6B08.svg?width=226&height=59":"assets/dr.derekk/images/qGPuxhMguNv4jn5f35KJ5Yw6B08__q4cb7f5e08e0b.svg","/sites/3jpERwBiajgcDoozk56hpo/IY-B2P-KIqpNFe-25tpSrgrBHDPQb9Ickp5hmMzQlho.DrCdpD5R.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/IY-B2P-KIqpNFe-25tpSrgrBHDPQb9Ickp5hmMzQlho.DrCdpD5R.js","/sites/3jpERwBiajgcDoozk56hpo/fontshare-B2QLD7YB.DvJd7ZmJ.js":"assets/dr.derekk/sites/3jpERwBiajgcDoozk56hpo/fontshare-B2QLD7YB.DvJd7ZmJ.js","/modules/nQ1dLk0Vg2CnGd6jfr8i/h7DCIIEFR5MFY9FZlcEO/rmfq6NAx4-1.js":"assets/dr.derekk/modules/nQ1dLk0Vg2CnGd6jfr8i/h7DCIIEFR5MFY9FZlcEO/rmfq6NAx4-1.js","/modules/nQ1dLk0Vg2CnGd6jfr8i/h7DCIIEFR5MFY9FZlcEO/rmfq6NAx4-0.js":"assets/dr.derekk/modules/nQ1dLk0Vg2CnGd6jfr8i/h7DCIIEFR5MFY9FZlcEO/rmfq6NAx4-0.js","/modules/3jCvwyuebaXDvb64jCXI/1EftxpmXPU7HeyQajz4R/UPVhgwxS9-0.js":"assets/dr.derekk/modules/3jCvwyuebaXDvb64jCXI/1EftxpmXPU7HeyQajz4R/UPVhgwxS9-0.js","/modules/3jCvwyuebaXDvb64jCXI/1EftxpmXPU7HeyQajz4R/UPVhgwxS9-1.js":"assets/dr.derekk/modules/3jCvwyuebaXDvb64jCXI/1EftxpmXPU7HeyQajz4R/UPVhgwxS9-1.js","/cms/nQ1dLk0Vg2CnGd6jfr8i/h7DCIIEFR5MFY9FZlcEO/rmfq6NAx4-chunk-default-0.framercms":"assets/dr.derekk/cms/nQ1dLk0Vg2CnGd6jfr8i/h7DCIIEFR5MFY9FZlcEO/rmfq6NAx4-chunk-default-0.framercms","/cms/nQ1dLk0Vg2CnGd6jfr8i/h7DCIIEFR5MFY9FZlcEO/rmfq6NAx4-indexes-default-0.framercms":"assets/dr.derekk/cms/nQ1dLk0Vg2CnGd6jfr8i/h7DCIIEFR5MFY9FZlcEO/rmfq6NAx4-indexes-default-0.framercms","/cms/3jCvwyuebaXDvb64jCXI/1EftxpmXPU7HeyQajz4R/UPVhgwxS9-indexes-default-0.framercms":"assets/dr.derekk/cms/3jCvwyuebaXDvb64jCXI/1EftxpmXPU7HeyQajz4R/UPVhgwxS9-indexes-default-0.framercms","/cms/3jCvwyuebaXDvb64jCXI/1EftxpmXPU7HeyQajz4R/UPVhgwxS9-chunk-default-0.framercms":"assets/dr.derekk/cms/3jCvwyuebaXDvb64jCXI/1EftxpmXPU7HeyQajz4R/UPVhgwxS9-chunk-default-0.framercms","/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20":"assets/portable-spinner.svg"};
  const routes = ["/","/about","/contact","/treatments","/404","/treatments/acne-laser-treatment","/treatments/pigmentation-removal","/treatments/laser-skin-rejuvenation","/treatments/hydrafacial","/treatments/chemical-peel","/treatments/microneedling","/treatments/jawline-filler","/treatments/chin-filler","/treatments/cheek-filler","/treatments/lip-filler","/treatments/forehead-line-treatment","/treatments/frown-line-treatment","/treatments/crow-s-feet-treatment","/treatments/brow-lift","/legal/privacy-policy","/treatments/biorevitalization","/treatments/mesotherapy","/treatments/prp-therapy","/treatments/collagen-therapy","/treatments/botox-full-face","/treatments/upper-face-botulinum-therapy","/treatments/ultraformer-smas-lifting","/treatments/lumecca-ipl","/treatments/morpheus8-rf-microneedling","/treatments/volnewmer-rf-lifting","/treatments/oligio-rf-lifting","/treatments/ulfit-body-contouring","/treatments/venus-neck-lines-treatment","/treatments/jowl-contour-correction","/treatments/temple-filler","/treatments/radiesse-collagen-stimulation","/treatments/polylactic-acid-collagen-stimulation","/treatments/co2-laser-resurfacing","/treatments/thulium-laser-rejuvenation","/treatments/scar-subcision"];
  const assetsByPath = new Map();
  for (const [key, path] of Object.entries(assetMap)) {
    const pathname = key.split('?')[0];
    if (!assetsByPath.has(pathname) || !path.includes('__q')) assetsByPath.set(pathname, path);
  }
  globalThis.__drDerekkSiteRoot = siteRoot.href;
  const wordmarkVersion = '5bcc261c6b8d';
  const iconAndPreviewVersion = 'brand-ss3-650-20261103';
  const brandAssetVersions = new Map([
    ["assets/brand/favicon.svg", iconAndPreviewVersion],
    ["assets/brand/favicon-32.png", iconAndPreviewVersion],
    ["assets/brand/apple-touch-icon.png", iconAndPreviewVersion],
    ["favicon.ico", iconAndPreviewVersion],
    ["assets/dr.derekk/assets/d0ve0G4ZE0pInbfpfAkJUpcNt4E.png", iconAndPreviewVersion],
    ["assets/dr.derekk/images/UiYALh0wtmR22ukVOhKyTmCWNdo.png", iconAndPreviewVersion],
    ["assets/dr.derekk/images/d0ve0G4ZE0pInbfpfAkJUpcNt4E.png", iconAndPreviewVersion],
    ["assets/dr.derekk/images/juIVPIOlhVmLY4hoxUQpMQuAw.png", iconAndPreviewVersion],
    ["assets/dr.derekk/images/JswTjukBm0GEEmbddTNi9yk2kM__q232da8bb8f2c.svg", wordmarkVersion],
    ["assets/dr.derekk/images/JswTjukBm0GEEmbddTNi9yk2kM__q2cc2eda10c3b.svg", wordmarkVersion],
    ["assets/dr.derekk/images/qGPuxhMguNv4jn5f35KJ5Yw6B08__q4cb7f5e08e0b.svg", iconAndPreviewVersion],
    ["assets/dr.derekk/images/qGPuxhMguNv4jn5f35KJ5Yw6B08__qd6f17568eaaf.svg", iconAndPreviewVersion],
    ["assets/brand/social-preview.png", iconAndPreviewVersion],
    ["assets/dr.derekk/assets/kYUO6CnhArtC2eEn3sjsmp3CPA.png", iconAndPreviewVersion],
    ["assets/dr.derekk/images/kYUO6CnhArtC2eEn3sjsmp3CPA.png", iconAndPreviewVersion],
  ].map(([path, version]) => [new URL(path, siteRoot).pathname, version]));
  function localAssetUrl(path) {
    const url = new URL(path, siteRoot);
    const version = brandAssetVersions.get(url.pathname);
    if (version) url.searchParams.set('v', version);
    return url.href;
  }
  globalThis.__drDerekkAssetString = value => {
    if (typeof value !== 'string') return value;
    return value.replace(/https?:\/\/[^\s"'`<>,)\\]+|assets\/[^\s"'`<>,)\\]+/g, candidate => {
      if (candidate.startsWith('assets/')) return localAssetUrl(candidate);
      let url;
      try { url = new URL(candidate); } catch { return candidate; }
      const path = assetMap[url.pathname + url.search] || assetsByPath.get(url.pathname);
      return path ? localAssetUrl(path) : candidate;
    });
  };
  globalThis.__drDerekkPath = path => siteRoot.pathname.replace(/\/$/, '') + (path === '/' ? '/' : path);

  // Read local CMS byte ranges from a cached binary file on static hosts.
  const originalFetch = globalThis.fetch.bind(globalThis);
  const cmsFiles = new Map();
  globalThis.fetch = async (input, init) => {
    let url;
    try { url = new URL(input instanceof Request ? input.url : input, document.baseURI); } catch { return originalFetch(input, init); }
    const ranges = url.searchParams.get('range');
    if (url.origin !== location.origin || !url.pathname.endsWith('.framercms') || !ranges) return originalFetch(input, init);
    url.searchParams.delete('range');
    const key = url.href;
    if (!cmsFiles.has(key)) {
      cmsFiles.set(key, originalFetch(key, init).then(async response => {
        if (!response.ok) throw new Error('CMS file failed: ' + response.status);
        return new Uint8Array(await response.arrayBuffer());
      }));
    }
    const full = await cmsFiles.get(key);
    const parts = ranges.split(',').map(range => {
      const match = /^(\d+)-(\d+)$/.exec(range);
      if (!match) throw new Error('Invalid local CMS range');
      return full.slice(Number(match[1]), Number(match[2]) + 1);
    });
    const size = parts.reduce((sum, part) => sum + part.length, 0);
    const merged = new Uint8Array(size);
    let offset = 0;
    for (const part of parts) { merged.set(part, offset); offset += part.length; }
    return new Response(merged, { status: 200, headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': String(size) } });
  };

  const routeSet = new Set(routes);
  function localRoute(href) {
    if (!href || /^(#|mailto:|tel:|data:|javascript:)/i.test(href)) return null;
    let url;
    try { url = new URL(href, document.baseURI); } catch { return null; }
    if (url.origin !== location.origin) return null;
    let route = url.pathname;
    if (url.origin === location.origin && route.startsWith(siteRoot.pathname)) {
      route = '/' + route.slice(siteRoot.pathname.length);
    }
    route = route.replace(/\/index\.html$/, '/').replace(/\/$/, '') || '/';
    if (!routeSet.has(route)) return null;
    const result = new URL(route === '/' ? './' : route.slice(1) + '/', siteRoot);
    result.search = url.search;
    result.hash = url.hash;
    return result;
  }
  const appointmentId = 'appointment-location';
  const appointmentUrl = new URL('contact/#' + appointmentId, siteRoot);
  const consultationLabel = /^(?:Записаться на консультацию\s*)+$/iu;

  function isConsultationLink(link) {
    return link.hasAttribute('data-consultation-link')
      || consultationLabel.test(link.textContent.replace(/\s+/g, ' ').trim());
  }
  function visibleAppointmentSection() {
    // The static export contains separate copies for each breakpoint.
    return Array.from(document.querySelectorAll('section.framer-hFNGM'))
      .find(section => section.getClientRects().length);
  }
  function scrollToAppointment(section, behavior) {
    if (section.id !== appointmentId) {
      document.getElementById(appointmentId)?.removeAttribute('id');
      section.id = appointmentId;
    }
    if (!section.hasAttribute('tabindex')) section.tabIndex = -1;
    section.focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start', behavior });
  }
  function followAppointmentFragment() {
    if (location.hash !== appointmentUrl.hash) return;
    const section = visibleAppointmentSection();
    if (!section || section.id === appointmentId) return;
    scrollToAppointment(section, 'auto');
  }

  function fixLinks(parent) {
    const links = [];
    if (parent.nodeType === 1 && parent.matches('a[href]')) links.push(parent);
    if (parent.querySelectorAll) links.push(...parent.querySelectorAll('a[href]'));
    for (const link of links) {
      if (isConsultationLink(link)) {
        if (link.getAttribute('href') !== appointmentUrl.href) link.href = appointmentUrl.href;
        if (link.hasAttribute('target')) link.removeAttribute('target');
        continue;
      }
      if (link.textContent.trim() === 'Контакты' && !link.closest('nav')) {
        const contact = new URL('contact/', siteRoot).href;
        if (link.getAttribute('href') !== contact) link.setAttribute('href', contact);
      }
      const href = link.getAttribute('href');
      if (/^mailto:/i.test(href)) {
        const clean = href.replace(/^mailto:(?:\s|%20)+/i, 'mailto:');
        if (clean !== href) link.setAttribute('href', clean);
      }
      const route = localRoute(link.getAttribute('href'));
      if (route && link.getAttribute('href') !== route.href) link.setAttribute('href', route.href);
    }
  }
  let controlId = 0;
  function identify(element) {
    if (!element.id) element.id = 'dr-derekk-control-' + (++controlId);
    return element.id;
  }
  function disclosures() {
    for (const trigger of document.querySelectorAll('nav div[data-highlight][tabindex]')) {
      const open = trigger.getAttribute('data-framer-name') === 'Opened';
      const nav = trigger.closest('nav');
      const panel = nav.querySelector('[data-framer-name="Links"]');
      trigger.setAttribute('role', 'button');
      trigger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      trigger.setAttribute('aria-expanded', String(open));
      if (panel) trigger.setAttribute('aria-controls', identify(panel));
    }
    for (const nav of document.querySelectorAll('nav')) {
      const trigger = nav.querySelector('div[data-highlight][tabindex]');
      const closed = trigger && trigger.getAttribute('data-framer-name') !== 'Opened';
      for (const link of nav.querySelectorAll('a')) {
        if (link.getAttribute('data-framer-name') === 'Logo') continue;
        link.inert = Boolean(closed);
        link.setAttribute('aria-hidden', String(Boolean(closed)));
      }
    }
    const buttons = document.querySelectorAll('div[data-framer-name="Top"][data-highlight], div.framer-BVIhR[data-highlight]');
    for (const trigger of buttons) {
      const faq = trigger.getAttribute('data-framer-name') === 'Top';
      const owner = faq ? trigger.parentElement : trigger;
      const open = /^open/i.test(owner.getAttribute('data-framer-name') || '');
      const panel = faq ? owner.querySelector('[data-framer-name="Answer"]') : trigger.querySelector('p')?.parentElement;
      const heading = trigger.querySelector('h3,h4');
      trigger.setAttribute('role', 'button');
      trigger.setAttribute('aria-expanded', String(open));
      if (heading) trigger.setAttribute('aria-label', heading.textContent.trim());
      if (panel) {
        trigger.setAttribute('aria-controls', identify(panel));
        panel.setAttribute('aria-hidden', String(!open));
      }
    }
    for (const frame of document.querySelectorAll('iframe[src*="maps.google.com"]')) {
      frame.title = 'Место приёма: Москва, Садовническая, 5';
    }
  }
  const unprotectedField = 'input:not(.ym-disable-keys), textarea:not(.ym-disable-keys)';
  const formFieldObserver = new MutationObserver(records => {
    for (const { target } of records) {
      if (target.matches(unprotectedField)) target.classList.add('ym-disable-keys');
    }
  });
  function protectFormFields() {
    for (const form of document.forms) {
      for (const field of form.querySelectorAll(unprotectedField)) {
        field.classList.add('ym-disable-keys');
      }
      formFieldObserver.observe(form, { subtree: true, attributes: true, attributeFilter: ['class'] });
    }
  }
  let pageUpdateScheduled = false;
  function schedulePageUpdate() {
    if (pageUpdateScheduled) return;
    pageUpdateScheduled = true;
    queueMicrotask(() => {
      pageUpdateScheduled = false;
      protectFormFields();
      disclosures();
      followAppointmentFragment();
    });
  }
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') fixLinks(record.target);
      else for (const node of record.addedNodes) fixLinks(node);
    }
    schedulePageUpdate();
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href', 'target', 'data-framer-name', 'data-highlight', 'tabindex'] });
  window.addEventListener('hashchange', followAppointmentFragment);
  window.addEventListener('resize', followAppointmentFragment);
  document.addEventListener('DOMContentLoaded', () => {
    fixLinks(document);
    protectFormFields();
    disclosures();
    followAppointmentFragment();
    // Use an explicitly configured public URL for canonical metadata.
    const configured = globalThis.DR_DEREKK_CONFIG?.siteUrl;
    if (!configured) return;
    let root;
    try { root = new URL(configured); } catch { return; }
    if (!['https:', 'http:'].includes(root.protocol)) return;
    if (!root.pathname.endsWith('/')) root.pathname += '/';
    const current = new URL(location.href);
    const relative = current.pathname.startsWith(siteRoot.pathname)
      ? current.pathname.slice(siteRoot.pathname.length) : '';
    const canonical = new URL(relative, root).href;
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.append(link); }
    link.href = canonical;
    let og = document.querySelector('meta[property="og:url"]');
    if (!og) { og = document.createElement('meta'); og.setAttribute('property', 'og:url'); document.head.append(og); }
    og.content = canonical;
    for (const meta of document.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]')) {
      const image = new URL(meta.content, siteRoot);
      if (image.origin === siteRoot.origin && image.pathname.startsWith(siteRoot.pathname)) {
        const publishedImage = new URL(image.pathname.slice(siteRoot.pathname.length), root);
        publishedImage.search = image.search;
        publishedImage.hash = image.hash;
        meta.content = publishedImage.href;
      }
    }
  });
  function tapControl(trigger) {
    // Motion attaches its tap keyboard handler to Enter rather than click.
    for (const type of ['keydown', 'keyup']) {
      trigger.dispatchEvent(new KeyboardEvent(type, { key: 'Enter', code: 'Enter', bubbles: true }));
    }
  }
  const openMenuControl = 'div[data-highlight][data-framer-name="Opened"]';
  document.addEventListener('keydown', event => {
    if (event.key === ' ' && !event.repeat) {
      const button = event.target.closest?.('div[role="button"][data-highlight]');
      if (button) {
        event.preventDefault();
        event.stopImmediatePropagation();
        tapControl(button);
        return;
      }
    }
    if (event.key !== 'Escape') return;
    const trigger = document.querySelector(`nav ${openMenuControl}`);
    if (trigger) {
      event.preventDefault();
      trigger.focus();
      tapControl(trigger);
    }
  }, true);
  document.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.hasAttribute('download')) return;
    if (isConsultationLink(link)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      const section = visibleAppointmentSection();
      if (!section) {
        location.assign(appointmentUrl.href);
        return;
      }

      const menuControl = link.closest('nav')?.querySelector(openMenuControl);
      if (menuControl) {
        menuControl.focus({ preventScroll: true });
        tapControl(menuControl);
      }
      // Retain the destination if the export replaces the responsive section while loading.
      if (location.hash !== appointmentUrl.hash) {
        const current = new URL(location.href);
        current.hash = appointmentUrl.hash;
        history.pushState(history.state, '', current.href);
      }
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollToAppointment(section, reduceMotion ? 'auto' : 'smooth');
      return;
    }
    if (link.target === '_blank') return;
    const route = localRoute(link.getAttribute('href'));
    if (!route) return;
    const current = location.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '') || '/';
    const next = route.pathname.replace(/\/$/, '') || '/';
    if (next === current && route.hash) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    location.assign(route.href);
  }, true);

  // Contact delivery requires an explicitly configured endpoint.
  // Set formEndpoint in site-config.js to a form service you control.
  const pendingForms = new WeakSet();
  document.addEventListener('submit', async event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (pendingForms.has(form)) return;
    const config = globalThis.DR_DEREKK_CONFIG || {};
    let status = form.querySelector('[data-dr-derekk-form-status]');
    if (!status) {
      status = document.createElement('p');
      status.dataset.drDerekkFormStatus = '';
      status.setAttribute('role', 'status');
      status.style.cssText = 'color:#522714;font:inherit;line-height:1.5;width:100%;margin:12px 0;';
      form.append(status);
    }
    if (!config.formEndpoint) {
      status.textContent = 'Отправка сообщений пока не подключена. Для записи на консультацию позвоните по указанному на странице номеру.';
      return;
    }
    const submit = form.querySelector('[type="submit"]');
    pendingForms.add(form);
    form.setAttribute('aria-busy', 'true');
    if (submit) submit.disabled = true;
    status.textContent = 'Отправляем…';
    try {
      const response = await fetch(config.formEndpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Form service returned ' + response.status);
      status.textContent = 'Спасибо! Ваше сообщение отправлено.';
      form.reset();
      // Controlled React inputs need a native setter after a form reset.
      // restores their last rendered values; notify React after clearing them.
      for (const field of form.querySelectorAll('input:not([type="hidden"]), textarea')) {
        if (!['text', 'email', 'tel', 'textarea'].includes(field.type)) continue;
        const prototype = field instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(prototype, 'value').set.call(field, '');
        field.dispatchEvent(new Event('input', { bubbles: true }));
      }
    } catch {
      status.textContent = 'Не удалось отправить сообщение. Для связи воспользуйтесь указанным на странице телефоном.';
    } finally {
      pendingForms.delete(form);
      form.setAttribute('aria-busy', 'false');
      if (submit) submit.disabled = false;
    }
  }, true);
})();
