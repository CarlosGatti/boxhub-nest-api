import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingDayroomCreateWithoutTiersInput } from './csp-housing-dayroom-create-without-tiers.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomCreateOrConnectWithoutTiersInput } from './csp-housing-dayroom-create-or-connect-without-tiers.input';
import { Prisma } from '@prisma/client';
import { CspHousingDayroomWhereUniqueInput } from './csp-housing-dayroom-where-unique.input';

@InputType()
export class CspHousingDayroomCreateNestedOneWithoutTiersInput {

    @Field(() => CspHousingDayroomCreateWithoutTiersInput, {nullable:true})
    @Type(() => CspHousingDayroomCreateWithoutTiersInput)
    create?: CspHousingDayroomCreateWithoutTiersInput;

    @Field(() => CspHousingDayroomCreateOrConnectWithoutTiersInput, {nullable:true})
    @Type(() => CspHousingDayroomCreateOrConnectWithoutTiersInput)
    connectOrCreate?: CspHousingDayroomCreateOrConnectWithoutTiersInput;

    @Field(() => CspHousingDayroomWhereUniqueInput, {nullable:true})
    @Type(() => CspHousingDayroomWhereUniqueInput)
    connect?: Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>;
}
