import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingTierWhereUniqueInput } from './csp-housing-tier-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingTierCreateInput } from './csp-housing-tier-create.input';
import { CspHousingTierUpdateInput } from './csp-housing-tier-update.input';

@ArgsType()
export class UpsertOneCspHousingTierArgs {

    @Field(() => CspHousingTierWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingTierWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>;

    @Field(() => CspHousingTierCreateInput, {nullable:false})
    @Type(() => CspHousingTierCreateInput)
    create!: CspHousingTierCreateInput;

    @Field(() => CspHousingTierUpdateInput, {nullable:false})
    @Type(() => CspHousingTierUpdateInput)
    update!: CspHousingTierUpdateInput;
}
