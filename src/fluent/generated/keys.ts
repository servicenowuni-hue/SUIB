import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '57a0e5679f4c4f1056f96dd81224abc2': {
                        table: 'sys_scope_privilege'
                        id: '57a0e5679f4c4f1056f96dd81224abc2'
                    }
                    '60d1692b9f4c4f1056f96dd81224ab62': {
                        table: 'sys_ui_element'
                        id: '60d1692b9f4c4f1056f96dd81224ab62'
                    }
                    '62542d6f9f4c4f1056f96dd81224abf7': {
                        table: 'sys_ui_element'
                        id: '62542d6f9f4c4f1056f96dd81224abf7'
                    }
                    '6a542d6f9f4c4f1056f96dd81224abf6': {
                        table: 'sys_ui_element'
                        id: '6a542d6f9f4c4f1056f96dd81224abf6'
                    }
                    '7211a9a79f4c4f1056f96dd81224ab41': {
                        table: 'sys_security_acl'
                        id: '7211a9a79f4c4f1056f96dd81224ab41'
                    }
                    '98b1652b9f4c4f1056f96dd81224ab31': {
                        table: 'sys_app_module'
                        id: '98b1652b9f4c4f1056f96dd81224ab31'
                    }
                    '9f91a12b9f4c4f1056f96dd81224abb6': {
                        table: 'sys_app_module'
                        id: '9f91a12b9f4c4f1056f96dd81224abb6'
                    }
                    a6542d6f9f4c4f1056f96dd81224abea: {
                        table: 'sys_ui_section'
                        id: 'a6542d6f9f4c4f1056f96dd81224abea'
                    }
                    acd1292b9f4c4f1056f96dd81224abce: {
                        table: 'sys_ui_section'
                        id: 'acd1292b9f4c4f1056f96dd81224abce'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '54a91b458e5b43c88d90588f6d413803'
                    }
                    brunch_items_create: {
                        table: 'sys_security_acl'
                        id: 'c8e8ed4101444aab99e10d2037ef6b19'
                    }
                    brunch_items_delete: {
                        table: 'sys_security_acl'
                        id: '94cbe8d7aa07483e93a3c0ba7972353f'
                    }
                    brunch_items_read: {
                        table: 'sys_security_acl'
                        id: '4e7843eb8093473bb72cc817cd3a34a7'
                    }
                    brunch_items_update: {
                        table: 'sys_security_acl'
                        id: 'f295cf06c1ba4f96bcdda77d59423942'
                    }
                    de712de79f4c4f1056f96dd81224ab85: {
                        table: 'sys_app_application'
                        id: 'de712de79f4c4f1056f96dd81224ab85'
                    }
                    dietary_label_gluten_free: {
                        table: 'x_undul_brunch_app_dietary_labels'
                        id: '730ff9b530154c998b6d66150ee6d21d'
                    }
                    dietary_label_halal: {
                        table: 'x_undul_brunch_app_dietary_labels'
                        id: '42530cef6a654014881557a182301339'
                    }
                    dietary_label_vegan: {
                        table: 'x_undul_brunch_app_dietary_labels'
                        id: '060ebc51bf2f45928a6fba86b263ffa9'
                    }
                    dietary_label_vegetarian: {
                        table: 'x_undul_brunch_app_dietary_labels'
                        id: 'a3938ec1035240069da456c0ed34032c'
                    }
                    dietary_labels_read: {
                        table: 'sys_security_acl'
                        id: '7cd5a5bac83e483fb8fc8e0b4dffbb33'
                    }
                    e0d1692b9f4c4f1056f96dd81224ab63: {
                        table: 'sys_ui_element'
                        id: 'e0d1692b9f4c4f1056f96dd81224ab63'
                    }
                    e0d1692b9f4c4f1056f96dd81224ab64: {
                        table: 'sys_ui_element'
                        id: 'e0d1692b9f4c4f1056f96dd81224ab64'
                    }
                    e8d1692b9f4c4f1056f96dd81224ab63: {
                        table: 'sys_ui_element'
                        id: 'e8d1692b9f4c4f1056f96dd81224ab63'
                    }
                    e8d1692b9f4c4f1056f96dd81224ab64: {
                        table: 'sys_ui_element'
                        id: 'e8d1692b9f4c4f1056f96dd81224ab64'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'f69634b71a384223a23eae544b3bb910'
                    }
                }
                composite: [
                    {
                        table: 'sys_db_object'
                        id: '00a1b28cb25e4672ab06eb3749693c9f'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '024f5b1e7d7544f79b5e567f9f89d481'
                        key: {
                            name: 'x_undul_brunch_app/main'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0343a48047924e549632f14e2740c076'
                        key: {
                            name: 'x_undul_brunch_app_dietary_labels'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '064251a573dd4cec95d5333104a242f3'
                        key: {
                            name: 'x_undul_brunch_app_dietary_labels'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '09ea0b90716e4519a1aef7acac8d0a04'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'item_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '0b6d2908ecf5446dbae13766bc6dfea9'
                        key: {
                            endpoint: 'x_undul_brunch_app_brunch_coordinator.do'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '258d295f30464bc89a0bb972b181cec0'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'category'
                            value: 'salad'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2abc68e202ce47eab2d82de0089ec5ee'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '39a5a8fa9acb42c7b8131d80d7681baa'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'category'
                            value: 'dessert'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3ad2b059f88a4bf39c2ca88ea96f77be'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3b6a2fc728cb4bd3af098ba353a19f8d'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'category'
                            value: 'drinks'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3bb10f99839145f5a0f802f243842fd4'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'participant_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '3bb942c432ce4225a27e02c5bf82f6cb'
                        key: {
                            name: 'x_undul_brunch_app_dietary_labels'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4b5aea595a674beea9361de357fa81f0'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'category'
                            value: 'savory_pies'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '54d0a316965e481b839365f2d76733ba'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'participant_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '60953fd579244288ad1b6b10562e3edd'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'labels'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '79f0c453e2b04c2689a0308fdd165882'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7a1e0eaed1e44448bdf5f950f9bf64ab'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'category'
                            value: 'other'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '80522b13f014461e9b75da025eca6afa'
                        key: {
                            name: 'x_undul_brunch_app_dietary_labels'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '829821bd247c48798ee77038cc2790d8'
                        key: {
                            name: 'x_undul_brunch_app_dietary_labels'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8776a5135a9647be8b2c7d9e96a28aac'
                        key: {
                            name: 'x_undul_brunch_app_dietary_labels'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8ebf130724244d1a8a538e9f82946dd1'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'labels'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9ad1d283132a444fb659abe17676d0c2'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a4ea1c82b6234fc0a51a0f7b83333a9c'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'category'
                            value: 'cheese'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'a6450090457c4e6b99a2cbaea3fd716c'
                        key: {
                            application_file: 'b2d8ed1e31b5408b8276b1aa2d6e72a8'
                            source_artifact: 'a7e51fdebda84c65a74c3949ed90fdd7'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'a7e51fdebda84c65a74c3949ed90fdd7'
                        key: {
                            name: 'x_undul_brunch_app_brunch_coordinator.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'b2d8ed1e31b5408b8276b1aa2d6e72a8'
                        key: {
                            name: 'x_undul_brunch_app/main.js.map'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b3a604012bbd4a85ac3bc7229342c6bd'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'b42a96aadbe54f9490e6e2831514e87e'
                        key: {
                            name: 'x_undul_brunch_app.brunch_coordinator'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c26220659bd148a281a9e6634e09eac2'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'item_name'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c700d908588b48359c52f3f5f3313e09'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cd1f023f400a419ea5d0c1cff35e97dd'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'category'
                            value: 'appetizer'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd9613f80f6b34562bd20b25513ebccc7'
                        key: {
                            name: 'x_undul_brunch_app_dietary_labels'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'df1b8af02a2446f2b7c2eee744707c8c'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ed6677a95b7e46298f1b29b4c2d88800'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'ef791ee7cb63476d9abdb69e4cf9de15'
                        key: {
                            name: 'x_undul_brunch_app_dietary_labels'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f4191301ed3a44ef8e12477b760ce62f'
                        key: {
                            application_file: '024f5b1e7d7544f79b5e567f9f89d481'
                            source_artifact: 'a7e51fdebda84c65a74c3949ed90fdd7'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f6c77f4cf61b47c99d6a722df0790a30'
                        key: {
                            application_file: '0b6d2908ecf5446dbae13766bc6dfea9'
                            source_artifact: 'a7e51fdebda84c65a74c3949ed90fdd7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f7eca0f0b95146b7b6ae935a99942aae'
                        key: {
                            name: 'x_undul_brunch_app_brunch_items'
                            element: 'category'
                            value: 'bread'
                        }
                    },
                ]
            }
        }
    }
}
