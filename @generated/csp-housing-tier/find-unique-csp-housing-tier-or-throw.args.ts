import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingTierWhereUniqueInput } from './csp-housing-tier-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspHousingTierOrThrowArgs {

    @Field(() => CspHousingTierWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingTierWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>;
}
