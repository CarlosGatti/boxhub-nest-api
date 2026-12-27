import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingDayroomWhereUniqueInput } from './csp-housing-dayroom-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomCreateWithoutTiersInput } from './csp-housing-dayroom-create-without-tiers.input';

@InputType()
export class CspHousingDayroomCreateOrConnectWithoutTiersInput {

    @Field(() => CspHousingDayroomWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingDayroomWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>;

    @Field(() => CspHousingDayroomCreateWithoutTiersInput, {nullable:false})
    @Type(() => CspHousingDayroomCreateWithoutTiersInput)
    create!: CspHousingDayroomCreateWithoutTiersInput;
}
