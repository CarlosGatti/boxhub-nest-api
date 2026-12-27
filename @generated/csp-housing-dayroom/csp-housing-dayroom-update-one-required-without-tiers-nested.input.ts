import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingDayroomCreateWithoutTiersInput } from './csp-housing-dayroom-create-without-tiers.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomCreateOrConnectWithoutTiersInput } from './csp-housing-dayroom-create-or-connect-without-tiers.input';
import { CspHousingDayroomUpsertWithoutTiersInput } from './csp-housing-dayroom-upsert-without-tiers.input';
import { Prisma } from '@prisma/client';
import { CspHousingDayroomWhereUniqueInput } from './csp-housing-dayroom-where-unique.input';
import { CspHousingDayroomUpdateToOneWithWhereWithoutTiersInput } from './csp-housing-dayroom-update-to-one-with-where-without-tiers.input';

@InputType()
export class CspHousingDayroomUpdateOneRequiredWithoutTiersNestedInput {

    @Field(() => CspHousingDayroomCreateWithoutTiersInput, {nullable:true})
    @Type(() => CspHousingDayroomCreateWithoutTiersInput)
    create?: CspHousingDayroomCreateWithoutTiersInput;

    @Field(() => CspHousingDayroomCreateOrConnectWithoutTiersInput, {nullable:true})
    @Type(() => CspHousingDayroomCreateOrConnectWithoutTiersInput)
    connectOrCreate?: CspHousingDayroomCreateOrConnectWithoutTiersInput;

    @Field(() => CspHousingDayroomUpsertWithoutTiersInput, {nullable:true})
    @Type(() => CspHousingDayroomUpsertWithoutTiersInput)
    upsert?: CspHousingDayroomUpsertWithoutTiersInput;

    @Field(() => CspHousingDayroomWhereUniqueInput, {nullable:true})
    @Type(() => CspHousingDayroomWhereUniqueInput)
    connect?: Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>;

    @Field(() => CspHousingDayroomUpdateToOneWithWhereWithoutTiersInput, {nullable:true})
    @Type(() => CspHousingDayroomUpdateToOneWithWhereWithoutTiersInput)
    update?: CspHousingDayroomUpdateToOneWithWhereWithoutTiersInput;
}
