import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingTierWhereUniqueInput } from './csp-housing-tier-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingTierUpdateWithoutDayroomInput } from './csp-housing-tier-update-without-dayroom.input';

@InputType()
export class CspHousingTierUpdateWithWhereUniqueWithoutDayroomInput {

    @Field(() => CspHousingTierWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingTierWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>;

    @Field(() => CspHousingTierUpdateWithoutDayroomInput, {nullable:false})
    @Type(() => CspHousingTierUpdateWithoutDayroomInput)
    data!: CspHousingTierUpdateWithoutDayroomInput;
}
