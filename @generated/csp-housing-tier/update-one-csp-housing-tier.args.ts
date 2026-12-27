import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingTierUpdateInput } from './csp-housing-tier-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspHousingTierWhereUniqueInput } from './csp-housing-tier-where-unique.input';

@ArgsType()
export class UpdateOneCspHousingTierArgs {

    @Field(() => CspHousingTierUpdateInput, {nullable:false})
    @Type(() => CspHousingTierUpdateInput)
    data!: CspHousingTierUpdateInput;

    @Field(() => CspHousingTierWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingTierWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>;
}
