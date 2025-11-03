import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'c282aca516dc4a098cddecd24ca620af'
                    }
                    'incident-manager-page': {
                        table: 'sys_ui_page'
                        id: '74c70dce00ff4792bc0e4df7759f0dbe'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '8fcc9ff79a70431ca8aeb5964e8e7ec2'
                    }
                    'x_1851113_my_test/main': {
                        table: 'sys_ux_lib_asset'
                        id: '31ec37a4e7b2442fbbb63ecfd53ef7b1'
                    }
                    'x_1851113_my_test/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: '87d09bfc100c47f28eeb2245be68156a'
                    }
                }
                composite: [
                    {
                        table: 'ua_table_licensing_config'
                        id: '02ab75bd14224610b0102c1c22095108'
                        key: {
                            name: 'x_1851113_my_test_incident'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '03574160d9b04e4faae034f6fca6408b'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'short_description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '03e4d60791f94c138160dc27bfcc0b20'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1d52572f9d744e2e8edeabd8893a9abb'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'status'
                            value: 'on_hold'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '328cc96c6c59474384639cdc8b7e3b21'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'status'
                            value: 'new'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '38ded2508de249eeb0cfdc7d04ff336b'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'priority'
                            value: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4140d239810e49d5ae70607ad70b87ac'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '429b2696ee664a678aada46d5f6b4ee2'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'status'
                            value: 'resolved'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '48d81c6eb39f4ccdb70e79ae67e11141'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5fbd41f7801548a7a25fc48e6285f64b'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '60ef8421d3f84ebb935147b620d01077'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '7b2b09e4cddf47db8ff4818db53f2ac4'
                        key: {
                            category: 'x_1851113_my_test_incident'
                            prefix: 'INC'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8322868d1bfb4f3cb0dbc87ba69c19ad'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8b80344757ad4f92b16c143b6aff8ea7'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'status'
                            value: 'closed'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '909ce8f12a604781a391160570fc34e6'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9238a50bcad0473ab25a9f8512685815'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a2b87e7c51534e42a9a4672a6d07f720'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'resolved_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ac375ffddc6d4307b732307d8bc418fc'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b8358682a93a4a31a70978cc0d09b26f'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'opened_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bdbaa73ae83f474fb0ef9b8c15c6aa83'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'priority'
                            value: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c352b56ef0e54d54bdc782f42c5b76a4'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'priority'
                            value: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c76c13f006a24517aba0b463b6160886'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'short_description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd0d10165bbf94379be3ac7c7f6bcd0fc'
                        key: {
                            name: 'x_1851113_my_test_incident'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e1a34fd52c2948b29ec03bf0ecff1c7e'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e22f65558d6a4ac69675b80a57230191'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'resolved_at'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eba88b8e48fb4754b03a0d1ce3f03207'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'opened_at'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ed25c4816c114d5e953cb90f2473b6c6'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f90693392e1c481da4792ddd1fcf9019'
                        key: {
                            name: 'x_1851113_my_test_incident'
                            element: 'priority'
                            value: '3'
                        }
                    },
                ]
            }
        }
    }
}
