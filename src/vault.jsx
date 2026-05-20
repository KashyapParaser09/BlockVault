import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import CryptoJS from 'crypto-js';
import { ShieldCheck, Home, AlertTriangle, Lock, FilePlus, Key, Eye, EyeOff, Loader } from 'lucide-react';

// --- IMPORTANT: Paste your final, correct ABI and Bytecode here ---
const contractABI = [
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "string",
				"name": "serviceId",
				"type": "string"
			}
		],
		"name": "EntryStored",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "string",
				"name": "serviceId",
				"type": "string"
			}
		],
		"name": "EntryUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "VaultInitialized",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "serviceId",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "key",
				"type": "string"
			}
		],
		"name": "getLogin",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "key",
				"type": "string"
			}
		],
		"name": "getMyServiceIds",
		"outputs": [
			{
				"internalType": "string[]",
				"name": "",
				"type": "string[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_secretKey",
				"type": "string"
			}
		],
		"name": "initializeVault",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "isInitialized",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "serviceId",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "username",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "encryptedPassword",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "key",
				"type": "string"
			}
		],
		"name": "storeLogin",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "serviceId",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "newUsername",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "newEncryptedPassword",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "key",
				"type": "string"
			}
		],
		"name": "updateLogin",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	}
];
const contractBytecode = '6080604052348015600e575f5ffd5b503360015f6101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555061225f8061005c5f395ff3fe608060405234801561000f575f5ffd5b506004361061007b575f3560e01c80633f86b941116100595780633f86b941146100eb578063483bdee4146101075780638da5cb5b14610137578063e0923125146101555761007b565b8063169de08c1461007f578063392e53cd1461009b5780633bc9e4f5146100b9575b5f5ffd5b610099600480360381019061009491906113a0565b610171565b005b6100a3610302565b6040516100b09190611401565b60405180910390f35b6100d360048036038101906100ce919061141a565b610315565b6040516100e293929190611508565b60405180910390f35b6101056004803603810190610100919061154b565b610696565b005b610121600480360381019061011c91906113a0565b610be4565b60405161012e9190611722565b60405180910390f35b61013f610e97565b60405161014c9190611781565b60405180910390f35b61016f600480360381019061016a919061154b565b610ebc565b005b60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff163373ffffffffffffffffffffffffffffffffffffffff1614610200576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016101f79061180a565b60405180910390fd5b600160149054906101000a900460ff1615610250576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161024790611898565b60405180910390fd5b5f815111610293576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161028a90611900565b60405180910390fd5b805f90816102a19190611b1b565b5060018060146101000a81548160ff0219169083151502179055503373ffffffffffffffffffffffffffffffffffffffff167f733be0fdaf77621eb46ef87502d63fea13e94bc406be6ae17d75d783e0ceaa8060405160405180910390a250565b600160149054906101000a900460ff1681565b6060805f83600160149054906101000a900460ff16610369576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161036090611c34565b60405180910390fd5b5f8151116103ac576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016103a390611c9c565b60405180910390fd5b5f6040516103ba9190611d56565b604051809103902081805190602001201461040a576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161040190611db6565b60405180910390fd5b60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff163373ffffffffffffffffffffffffffffffffffffffff1614610499576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161049090611e44565b60405180910390fd5b5f60025f60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20876040516105069190611e9c565b908152602001604051809103902090505f815f0180546105259061194b565b905011610567576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161055e90611efc565b60405180910390fd5b805f0181600101826002015482805461057f9061194b565b80601f01602080910402602001604051908101604052809291908181526020018280546105ab9061194b565b80156105f65780601f106105cd576101008083540402835291602001916105f6565b820191905f5260205f20905b8154815290600101906020018083116105d957829003601f168201915b505050505092508180546106099061194b565b80601f01602080910402602001604051908101604052809291908181526020018280546106359061194b565b80156106805780601f1061065757610100808354040283529160200191610680565b820191905f5260205f20905b81548152906001019060200180831161066357829003601f168201915b5050505050915094509450945050509250925092565b80600160149054906101000a900460ff166106e6576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016106dd90611c34565b60405180910390fd5b5f815111610729576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161072090611c9c565b60405180910390fd5b5f6040516107379190611d56565b6040518091039020818051906020012014610787576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161077e90611db6565b60405180910390fd5b5f8551116107ca576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016107c190611f64565b60405180910390fd5b5f84511161080d576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161080490611fcc565b60405180910390fd5b5f835111610850576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161084790612034565b60405180910390fd5b60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff163373ffffffffffffffffffffffffffffffffffffffff16146108df576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016108d6906120c2565b60405180910390fd5b60405180606001604052808581526020018481526020014281525060025f60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20866040516109669190611e9c565b90815260200160405180910390205f820151815f0190816109879190611b1b565b50602082015181600101908161099d9190611b1b565b50604082015181600201559050505f5f90505f5f90505b60035f60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2080549050811015610acd57868051906020012060035f60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f208281548110610a9557610a946120e0565b5b905f5260205f2001604051610aaa9190611d56565b604051809103902003610ac05760019150610acd565b80806001019150506109b4565b5080610b625760035f60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f2086908060018154018082558091505060019003905f5260205f20015f909190919091509081610b609190611b1b565b505b85604051610b709190611e9c565b604051809103902060015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff167ffe40616f505a3d3daf92331c2520c95f528c12acc5f1f62f96e4d639fd28f89460405160405180910390a3505050505050565b606081600160149054906101000a900460ff16610c36576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610c2d90611c34565b60405180910390fd5b5f815111610c79576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610c7090611c9c565b60405180910390fd5b5f604051610c879190611d56565b6040518091039020818051906020012014610cd7576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610cce90611db6565b60405180910390fd5b60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff163373ffffffffffffffffffffffffffffffffffffffff1614610d66576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610d5d9061217d565b60405180910390fd5b60035f60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20805480602002602001604051908101604052809291908181526020015f905b82821015610e8b578382905f5260205f20018054610e009061194b565b80601f0160208091040260200160405190810160405280929190818152602001828054610e2c9061194b565b8015610e775780601f10610e4e57610100808354040283529160200191610e77565b820191905f5260205f20905b815481529060010190602001808311610e5a57829003601f168201915b505050505081526020019060010190610de3565b50505050915050919050565b60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1681565b80600160149054906101000a900460ff16610f0c576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610f0390611c34565b60405180910390fd5b5f815111610f4f576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610f4690611c9c565b60405180910390fd5b5f604051610f5d9190611d56565b6040518091039020818051906020012014610fad576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610fa490611db6565b60405180910390fd5b60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff163373ffffffffffffffffffffffffffffffffffffffff161461103c576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016110339061220b565b60405180910390fd5b5f60025f60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f20866040516110a99190611e9c565b90815260200160405180910390205f0180546110c49061194b565b905011611106576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016110fd90611efc565b60405180910390fd5b60405180606001604052808581526020018481526020014281525060025f60015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f208660405161118d9190611e9c565b90815260200160405180910390205f820151815f0190816111ae9190611b1b565b5060208201518160010190816111c49190611b1b565b5060408201518160020155905050846040516111e09190611e9c565b604051809103902060015f9054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff167f379c1d2b166dddca664ed07eea9f2cde55a32fd3010f384aa08a04f49ed4df9560405160405180910390a35050505050565b5f604051905090565b5f5ffd5b5f5ffd5b5f5ffd5b5f5ffd5b5f601f19601f8301169050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b6112b28261126c565b810181811067ffffffffffffffff821117156112d1576112d061127c565b5b80604052505050565b5f6112e3611253565b90506112ef82826112a9565b919050565b5f67ffffffffffffffff82111561130e5761130d61127c565b5b6113178261126c565b9050602081019050919050565b828183375f83830152505050565b5f61134461133f846112f4565b6112da565b9050828152602081018484840111156113605761135f611268565b5b61136b848285611324565b509392505050565b5f82601f83011261138757611386611264565b5b8135611397848260208601611332565b91505092915050565b5f602082840312156113b5576113b461125c565b5b5f82013567ffffffffffffffff8111156113d2576113d1611260565b5b6113de84828501611373565b91505092915050565b5f8115159050919050565b6113fb816113e7565b82525050565b5f6020820190506114145f8301846113f2565b92915050565b5f5f604083850312156114305761142f61125c565b5b5f83013567ffffffffffffffff81111561144d5761144c611260565b5b61145985828601611373565b925050602083013567ffffffffffffffff81111561147a57611479611260565b5b61148685828601611373565b9150509250929050565b5f81519050919050565b5f82825260208201905092915050565b8281835e5f83830152505050565b5f6114c282611490565b6114cc818561149a565b93506114dc8185602086016114aa565b6114e58161126c565b840191505092915050565b5f819050919050565b611502816114f0565b82525050565b5f6060820190508181035f83015261152081866114b8565b9050818103602083015261153481856114b8565b905061154360408301846114f9565b949350505050565b5f5f5f5f608085870312156115635761156261125c565b5b5f85013567ffffffffffffffff8111156115805761157f611260565b5b61158c87828801611373565b945050602085013567ffffffffffffffff8111156115ad576115ac611260565b5b6115b987828801611373565b935050604085013567ffffffffffffffff8111156115da576115d9611260565b5b6115e687828801611373565b925050606085013567ffffffffffffffff81111561160757611606611260565b5b61161387828801611373565b91505092959194509250565b5f81519050919050565b5f82825260208201905092915050565b5f819050602082019050919050565b5f82825260208201905092915050565b5f61166282611490565b61166c8185611648565b935061167c8185602086016114aa565b6116858161126c565b840191505092915050565b5f61169b8383611658565b905092915050565b5f602082019050919050565b5f6116b98261161f565b6116c38185611629565b9350836020820285016116d585611639565b805f5b8581101561171057848403895281516116f18582611690565b94506116fc836116a3565b925060208a019950506001810190506116d8565b50829750879550505050505092915050565b5f6020820190508181035f83015261173a81846116af565b905092915050565b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f61176b82611742565b9050919050565b61177b81611761565b82525050565b5f6020820190506117945f830184611772565b92915050565b7f4f6e6c7920746865206f776e65722063616e2063616c6c20746869732066756e5f8201527f6374696f6e000000000000000000000000000000000000000000000000000000602082015250565b5f6117f460258361149a565b91506117ff8261179a565b604082019050919050565b5f6020820190508181035f830152611821816117e8565b9050919050565b7f5661756c742068617320616c7265616479206265656e20696e697469616c697a5f8201527f6564000000000000000000000000000000000000000000000000000000000000602082015250565b5f61188260228361149a565b915061188d82611828565b604082019050919050565b5f6020820190508181035f8301526118af81611876565b9050919050565b7f536563726574206b65792063616e6e6f7420626520656d7074790000000000005f82015250565b5f6118ea601a8361149a565b91506118f5826118b6565b602082019050919050565b5f6020820190508181035f830152611917816118de565b9050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52602260045260245ffd5b5f600282049050600182168061196257607f821691505b6020821081036119755761197461191e565b5b50919050565b5f819050815f5260205f209050919050565b5f6020601f8301049050919050565b5f82821b905092915050565b5f600883026119d77fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8261199c565b6119e1868361199c565b95508019841693508086168417925050509392505050565b5f819050919050565b5f611a1c611a17611a12846114f0565b6119f9565b6114f0565b9050919050565b5f819050919050565b611a3583611a02565b611a49611a4182611a23565b8484546119a8565b825550505050565b5f5f905090565b611a60611a51565b611a6b818484611a2c565b505050565b5b81811015611a8e57611a835f82611a58565b600181019050611a71565b5050565b601f821115611ad357611aa48161197b565b611aad8461198d565b81016020851015611abc578190505b611ad0611ac88561198d565b830182611a70565b50505b505050565b5f82821c905092915050565b5f611af35f1984600802611ad8565b1980831691505092915050565b5f611b0b8383611ae4565b9150826002028217905092915050565b611b2482611490565b67ffffffffffffffff811115611b3d57611b3c61127c565b5b611b47825461194b565b611b52828285611a92565b5f60209050601f831160018114611b83575f8415611b71578287015190505b611b7b8582611b00565b865550611be2565b601f198416611b918661197b565b5f5b82811015611bb857848901518255600182019150602085019450602081019050611b93565b86831015611bd55784890151611bd1601f891682611ae4565b8355505b6001600288020188555050505b505050505050565b7f5661756c74206e6f7420696e697469616c697a656400000000000000000000005f82015250565b5f611c1e60158361149a565b9150611c2982611bea565b602082019050919050565b5f6020820190508181035f830152611c4b81611c12565b9050919050565b7f536563726574206b6579207265717569726564000000000000000000000000005f82015250565b5f611c8660138361149a565b9150611c9182611c52565b602082019050919050565b5f6020820190508181035f830152611cb381611c7a565b9050919050565b5f81905092915050565b5f819050815f5260205f209050919050565b5f8154611ce28161194b565b611cec8186611cba565b9450600182165f8114611d065760018114611d1b57611d4d565b60ff1983168652811515820286019350611d4d565b611d2485611cc4565b5f5b83811015611d4557815481890152600182019150602081019050611d26565b838801955050505b50505092915050565b5f611d618284611cd6565b915081905092915050565b7f496e76616c696420736563726574206b657900000000000000000000000000005f82015250565b5f611da060128361149a565b9150611dab82611d6c565b602082019050919050565b5f6020820190508181035f830152611dcd81611d94565b9050919050565b7f596f752063616e206f6e6c7920676574206c6f67696e7320666f7220796f75725f8201527f206f776e207661756c7400000000000000000000000000000000000000000000602082015250565b5f611e2e602a8361149a565b9150611e3982611dd4565b604082019050919050565b5f6020820190508181035f830152611e5b81611e22565b9050919050565b5f81905092915050565b5f611e7682611490565b611e808185611e62565b9350611e908185602086016114aa565b80840191505092915050565b5f611ea78284611e6c565b915081905092915050565b7f456e74727920646f65736e2774206578697374000000000000000000000000005f82015250565b5f611ee660138361149a565b9150611ef182611eb2565b602082019050919050565b5f6020820190508181035f830152611f1381611eda565b9050919050565b7f53657276696365204944207265717569726564000000000000000000000000005f82015250565b5f611f4e60138361149a565b9150611f5982611f1a565b602082019050919050565b5f6020820190508181035f830152611f7b81611f42565b9050919050565b7f557365726e616d652072657175697265640000000000000000000000000000005f82015250565b5f611fb660118361149a565b9150611fc182611f82565b602082019050919050565b5f6020820190508181035f830152611fe381611faa565b9050919050565b7f50617373776f72642072657175697265640000000000000000000000000000005f82015250565b5f61201e60118361149a565b915061202982611fea565b602082019050919050565b5f6020820190508181035f83015261204b81612012565b9050919050565b7f596f752063616e206f6e6c792073746f7265206c6f67696e7320666f7220796f5f8201527f7572206f776e207661756c740000000000000000000000000000000000000000602082015250565b5f6120ac602c8361149a565b91506120b782612052565b604082019050919050565b5f6020820190508181035f8301526120d9816120a0565b9050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52603260045260245ffd5b7f596f752063616e206f6e6c792067657420736572766963652049447320666f725f8201527f20796f7572206f776e207661756c740000000000000000000000000000000000602082015250565b5f612167602f8361149a565b91506121728261210d565b604082019050919050565b5f6020820190508181035f8301526121948161215b565b9050919050565b7f596f752063616e206f6e6c7920757064617465206c6f67696e7320666f7220795f8201527f6f7572206f776e207661756c7400000000000000000000000000000000000000602082015250565b5f6121f5602d8361149a565b91506122008261219b565b604082019050919050565b5f6020820190508181035f830152612222816121e9565b905091905056fea2646970667358221220153193201df04e9910d7ef68120cd75874d36d674b97826dfd3a7a3d3caae21964736f6c634300081e0033'; // You must paste your bytecode here

export default function Vault() {
  const [error, setError] = useState('');
  const [userAddress, setUserAddress] = useState('');
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [isVaultInitialized, setIsVaultInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [connectAddress, setConnectAddress] = useState('');
  const [serviceIds, setServiceIds] = useState([]);
  const [credentials, setCredentials] = useState({ serviceId: '', username: '', password: '' });
  const [showCreds, setShowCreds] = useState(false);
  const [newServiceId, setNewServiceId] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [displayContractAddress, setDisplayContractAddress] = useState('');

  useEffect(() => {
    const getAddress = async () => {
      if (contract) {
        const address = await contract.getAddress();
        setDisplayContractAddress(address);
      } else {
        setDisplayContractAddress('');
      }
    };
    getAddress();
  }, [contract]);

  const encryptPassword = (plaintextPassword, key) => {
    return CryptoJS.AES.encrypt(plaintextPassword, key).toString();
  };

  const decryptPassword = (ciphertext, key) => {
    const bytes = CryptoJS.AES.decrypt(ciphertext, key);
    const decryptedText = bytes.toString(CryptoJS.enc.Utf8);
    if (!decryptedText) {
      throw new Error("Decryption failed. The secret key may be incorrect.");
    }
    return decryptedText;
  };

  const connectToMetaMask = async () => {
    if (typeof window.ethereum === 'undefined') return setError('MetaMask is not installed.');
    
    try {
      const ethersProvider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await ethersProvider.send("eth_requestAccounts", []);
      if (accounts.length > 0) {
        const ethersSigner = await ethersProvider.getSigner();
        setProvider(ethersProvider);
        setSigner(ethersSigner);
        setUserAddress(accounts[0]);
        setError('');
      }
    } catch (err) { handleError(err); }
  };

  const handleDeployContract = async () => {
    if (!signer) return alert('Please connect your wallet first.');
    if (!contractABI || contractABI.length === 0 || !contractBytecode || contractBytecode === '0x...' || contractBytecode.length < 10) {
      return alert('Developer Error: Please replace the placeholder bytecode in Vault.jsx with the correct, full bytecode from Remix.');
    }

    setIsLoading(true);
    setLoadingMessage('Checking balance and deploying...');
    try {
      const balance = await provider.getBalance(signer.address);
      if (balance.toString() === '0') {
          throw new Error("Insufficient funds. Your wallet has 0 ETH. Please get some test ETH from a faucet.");
      }
      
      const factory = new ethers.ContractFactory(contractABI, contractBytecode, signer);
      const deployedContract = await factory.deploy();
      
      setContract(deployedContract);
      alert(`Vault deployed successfully! Address: ${await deployedContract.getAddress()}`);
    } catch (err) {
      handleError(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConnectToVault = async () => {
    if (!connectAddress) return alert('Please enter a contract address.');
    if (!provider) return alert('Wallet not connected.');
    
    try {
      const code = await provider.getCode(connectAddress);
      if (code === '0x') {
        throw new Error("This address is not a smart contract. Please check the address and try again.");
      }

      const connectedContract = new ethers.Contract(connectAddress, contractABI, signer || provider);
      
      try {
        const initialized = await connectedContract.isInitialized();
        setContract(connectedContract);
        setIsVaultInitialized(initialized);
      } catch (e) {
        throw new Error("Connection failed. The address is a contract, but it does not seem to be a valid VaultChain contract.");
      }
    } catch(err) { handleError(err); }
  };

  const handleInitializeVault = async () => {
    if (!contract) return alert('No contract connected.');
    if (!secretKey) return alert('A secret key is required to initialize your vault.');

    setIsLoading(true);
    setLoadingMessage('Initializing your vault...');
    try {
      const tx = await contract.initializeVault(secretKey);
      await tx.wait();
      setIsVaultInitialized(true);
      alert('Vault initialized successfully!');
    } catch (err) {
      handleError(err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchServiceIds = async () => {
    if (!contract || !secretKey) return alert('Please enter your secret key to unlock and load services.');
    setIsLoading(true);
    setLoadingMessage('Fetching your service IDs...');
    try {
      const ids = await contract.getMyServiceIds(secretKey);
      setServiceIds(ids);
    } catch (err) {
      handleError(err);
    } finally { setIsLoading(false); }
  };

  const handleStoreLogin = async (e) => {
    e.preventDefault();
    if (!newServiceId || !newUsername || !newPassword || !secretKey) return alert('Please enter your secret key in the input field above to add a new credential.');
    
    setIsLoading(true);
    setLoadingMessage(`Encrypting and storing credentials for ${newServiceId}...`);
    try {
      const encryptedPassword = encryptPassword(newPassword, secretKey);

      const tx = await contract.storeLogin(newServiceId, newUsername, encryptedPassword, secretKey);
      await tx.wait();
      alert('Login stored successfully!');
      fetchServiceIds();
      setNewServiceId(''); setNewUsername(''); setNewPassword('');
    } catch (err) {
      handleError(err);
    } finally { setIsLoading(false); }
  };

  const handleGetLogin = async (serviceId) => {
    if (!contract || !secretKey) {
      alert("Please enter your secret key in the input field above the table to view passwords.");
      return;
    }
    
    setIsLoading(true);
    setLoadingMessage(`Fetching and decrypting credentials for ${serviceId}...`);
    try {
      const login = await contract.getLogin(serviceId, secretKey);
      const encryptedPassword = login[1];

      const decryptedPassword = decryptPassword(encryptedPassword, secretKey);

      setCredentials({ serviceId, username: login[0], password: decryptedPassword });
      setShowCreds(true);
    } catch (err) {
      handleError(err);
    } finally { setIsLoading(false); }
  };

  const handleError = (err) => {
    console.error("An error occurred:", err);
    if (err.code === 'UNPREDICTABLE_GAS_LIMIT') {
        alert('Error: Gas estimation failed. This is likely due to an incorrect contract bytecode. Please re-compile and paste the new bytecode. Also ensure your wallet has enough funds.');
    } else {
        const message = err.reason || err.data?.message || err.message || 'An unknown error occurred.';
        alert(`Error: ${message}`);
    }
  };

  const disconnect = () => {
    setUserAddress(''); setProvider(null); setSigner(null); setContract(null);
    setSecretKey(''); setIsVaultInitialized(false);
  };

  const renderContent = () => {
    if (!userAddress) {
      return (
        <div className="connect-wallet-card">
          <img src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg" alt="MetaMask Fox" className="metamask-logo" />
          <h2>Connect Your Wallet</h2>
          <p>Connect your MetaMask wallet to access or create your secure vault.</p>
          <button className="btn btn-primary btn-lg" onClick={connectToMetaMask}>Connect to MetaMask</button>
          {error && <div className="error-message"><AlertTriangle size={20} /><p>{error}</p></div>}
        </div>
      );
    }

    if (!contract) {
      return (
        <div className="vault-actions-grid">
          <div className="vault-action-card">
            <div className="card-icon-wrapper"><FilePlus size={24} /></div>
            <h3>Create a New Vault</h3>
            <p>Deploy a new, empty vault contract to the blockchain.</p>
            <button className="btn btn-primary" onClick={handleDeployContract}>Deploy New Vault</button>
          </div>
          <div className="vault-action-card">
            <div className="card-icon-wrapper"><Key size={24} /></div>
            <h3>Access Existing Vault</h3>
            <p>Enter the address of your deployed vault contract to connect.</p>
            <div className="input-group">
              <label htmlFor="connectAddress">Contract Address</label>
              <input id="connectAddress" type="text" className="form-input" placeholder="0x..." value={connectAddress} onChange={(e) => setConnectAddress(e.target.value)} />
            </div>
            <button className="btn btn-primary" onClick={handleConnectToVault}>Connect to Vault</button>
          </div>
        </div>
      );
    }

    if (!isVaultInitialized) {
      return (
        <div className="vault-action-card">
            <div className="card-icon-wrapper"><Lock size={24} /></div>
            <h3>Initialize Your Vault</h3>
            <p>Your vault is deployed but not yet secured. Set a secret key to initialize it. This can only be done once.</p>
            <div className="input-group">
              <label htmlFor="secretKeyInit">Secret Key</label>
              <input id="secretKeyInit" type="password" className="form-input" placeholder="Enter your secret key" value={secretKey} onChange={(e) => setSecretKey(e.target.value)} />
            </div>
            <button className="btn btn-primary" onClick={handleInitializeVault}>Initialize Vault</button>
        </div>
      )
    }

    return (
      <div className="vault-dashboard">
        <div className="dashboard-section add-login-section">
          <h3>Add New Credential</h3>
          <form onSubmit={handleStoreLogin} className="add-login-form">
            <input type="text" placeholder="Service (e.g., Google)" value={newServiceId} onChange={e => setNewServiceId(e.target.value)} required />
            <input type="text" placeholder="Username / Email" value={newUsername} onChange={e => setNewUsername(e.target.value)} required />
            <input type="password" placeholder="Password" value={newPassword} onChange={e => setNewPassword(e.target.value)} required />
            <button type="submit" className="btn btn-primary">Store Login</button>
          </form>
        </div>
        <div className="dashboard-section service-list-section">
          <h3>Your Stored Services</h3>
          <div className="secret-key-area">
            <input type="password" placeholder="Enter Secret Key to Unlock Vault" value={secretKey} onChange={e => setSecretKey(e.target.value)} />
            <button className="btn btn-secondary" onClick={fetchServiceIds}>Load Services</button>
          </div>
          <div className="service-table">
            <table>
              <thead><tr><th>Service</th><th>Username</th><th>Password</th><th>Action</th></tr></thead>
              <tbody>
                {serviceIds.length > 0 ? serviceIds.map(id => (
                  <tr key={id}>
                    <td>{id}</td>
                    <td>{showCreds && credentials.serviceId === id ? credentials.username : '••••••••'}</td>
                    <td>{showCreds && credentials.serviceId === id ? <span className="password-visible">{credentials.password}</span> : '••••••••'}</td>
                    <td>
                      {showCreds && credentials.serviceId === id ? 
                         <button className="btn-icon" onClick={() => setShowCreds(false)}><EyeOff size={20} /></button> :
                         <button className="btn-icon" onClick={() => handleGetLogin(id)}><Eye size={20} /></button>
                      }
                    </td>
                  </tr>
                )) : (<tr><td colSpan="4">No services found. Add one or click "Load Services".</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="app-container">
      {isLoading && <div className="loading-overlay"><Loader className="spinner" size={48} /><p>{loadingMessage}</p></div>}
      <header className="header"><div className="container header-content">
          <div className="logo"><ShieldCheck className="logo-icon" size={30} /><span className="logo-text">BlockVault</span></div>
          <nav className="nav-desktop"><a href="#home" className="vault-home-link"><Home className="home-icon" size={20} /><span>Home</span></a></nav>
          <div className="menu-mobile-button"><a href="#home" className="vault-home-link"><Home className="home-icon" size={28} /></a></div>
      </div></header>
      <main className="vault-main"><div className="container">
          {userAddress && (
            <div className="wallet-connected-header">
              <p className="wallet-address"><strong>Connected:</strong><span>{`${userAddress.substring(0, 6)}...${userAddress.substring(userAddress.length - 4)}`}</span></p>
              {displayContractAddress && <p className="contract-address"><strong>Vault:</strong> {`${displayContractAddress.substring(0, 6)}...${displayContractAddress.substring(displayContractAddress.length - 4)}`}</p>}
              <button className="btn btn-secondary" onClick={disconnect}>Disconnect</button>
            </div>
          )}
          {renderContent()}
      </div>
      </main>
      {/* Footer */}
            <footer className="footer">
              <div className="container footer-content">
                <div className="footer-grid">
                  <div className="footer-about">
                    <div className="logo">
                      <ShieldCheck className="logo-icon-footer" size={28} />
                      <span className="logo-text">BlockVault</span>
                    </div>
                    <p>The decentralized password manager for the new internet. Your keys, your data, your control.</p>
                  </div>
                  <div className="footer-links">
                    <h3>Product</h3>
                    <ul>
                      <li><a href="#features">Features</a></li>
                      <li><a href="#how-it-works">How It Works</a></li>
                      <li><a href="#">Security</a></li>
                      <li><a href="#">Download</a></li>
                    </ul>
                  </div>
                  <div className="footer-links">
                    <h3>Company</h3>
                    <ul>
                      <li><a href="#">About Us</a></li>
                      <li><a href="#">Blog</a></li>
                      <li><a href="#">Contact</a></li>
                      <li><a href="#">Privacy Policy</a></li>
                    </ul>
                  </div>
                </div>
                <div className="footer-bottom">
                  <p>© {new Date().getFullYear()} BlockVault. All rights reserved.</p>
                </div>
              </div>
            </footer>
    </div>
    
  );
}
