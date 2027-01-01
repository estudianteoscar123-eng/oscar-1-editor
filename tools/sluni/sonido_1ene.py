ARRANQUE=3
AHOGADA=-25.5; TAPA=1400; HUECO=.5                                                     # cancion ahogada mas presente (usuario, 1 ene.: antes -31, muy suave)
# (segundo, archivo, modo, nivel dB, duracion)  'p' el pico cae ahi · 'i' empieza ahi.   El final queda ahogado y se funde con el inicio (regla 45).
DUCK=.66                                                                  # cuanto bajan los efectos mientras habla
MUS={'asta':(3.49,[(8.70,10.75,1),(35.55,37.5,.18)])}
# riser musical + boom afinados con la cancion: (segundo del golpe, duracion del riser = 4 pulsos, tonica Hz, pulso, nivel riser, nivel boom)
ENT={'asta':(8.74,3.29,164.81,73.0,-23,-12)}
E={'asta':[
 (0.0,'zd_hitbig_2','p',-22,.9),(1.27,'n3_punch_4','p',-18,.5),(1.35,'s1_sand_3','p',-22,1.0),
 (2.3,'deep_boom_2','p',-16,1.2),(2.35,'d2_growl_2','i',-29,.9),(3.3,'sword_swing_3','p',-24,.9),(3.95,'d2_clash_2','p',-26,.9),
 (4.8,'qw_wind_2','i',-29,1.9),(8.52,'soft_whoosh_2','p',-19,1.2),(8.74,'lv_boom_2','p',-14,2.6),(8.74,'jh_fall_3','p',-20,2.2),(9.0,'qb_fireroar_2','i',-27,1.6),
 (13.12,'jh_sword_4','p',-23,1.0),(13.9,'sword_draw_2','p',-22,1.2),(15.5,'lv_roar_2','p',-27,1.8),(16.9,'wind_howl_2','i',-32,1.2),
 (20.6,'d2_pages_3','p',-28,1.1),(21.8,'whoosh_deep_2','p',-24,1.1),(22.3,'sub_2','p',-22,1.3),(23.1,'qb_crowd_2','i',-32,1.9),(25.05,'impact_2','p',-23,1.0),(25.1,'lw_flame_3','i',-27,1.4),
 (28.3,'body_fall_2','p',-19,.9),(28.45,'breath_3','p',-27,1.2),(29.45,'zd_chaindrop_2','p',-18,1.1),(30.56,'zk_cadenab_2','p',-21,1.2),(31.2,'heartbeat_slow_2','i',-25,1.2),
 (32.2,'wind_soft_2','i',-31,3.2),(33.95,'qb_cloth_2','p',-28,.8),(35.6,'qw_heart_4','p',-22,1.0),(36.58,'thunder_crack_2','p',-22,1.6),(36.6,'sub_boom_2','p',-19,1.4),
 (39.2,'swing_2','p',-20,.8),(40.9,'metal_scrape_2','p',-27,.8),(41.45,'c3_explo_4','p',-20,1.8),(42.55,'n3_blast_2','p',-22,1.1),(43.4,'d2_demon_3','i',-28,1.3),(44.2,'n3_zap_3','p',-27,.5),
 (47.45,'qb_harp_2','i',-31,1.8),(48.0,'sparkle_2','i',-28,1.3),(51.9,'zd_whooshbig_2','p',-25,1.1),(53.3,'choir_ah_2','i',-31,1.7),(54.0,'swoosh_2','p',-25,.9)]}
