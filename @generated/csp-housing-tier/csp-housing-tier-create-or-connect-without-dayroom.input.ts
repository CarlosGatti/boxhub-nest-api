import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingTierWhereUniqueInput } from './csp-housing-tier-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingTierCreateWithoutDayroomInput } from './csp-housing-tier-create-without-dayroom.input';

@InputType()
export class CspHousingTierCreateOrConnectWithoutDayroomInput {

    @Field(() => CspHousingTierWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingTierWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>;

    @Field(() => CspHousingTierCreateWithoutDayroomInput, {nullable:false})
    @Type(() => CspHousingTierCreateWithoutDayroomInput)
    create!: CspHousingTierCreateWithoutDayroomInput;
}
