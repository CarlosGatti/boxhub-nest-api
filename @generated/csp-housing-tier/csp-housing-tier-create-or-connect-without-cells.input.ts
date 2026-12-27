import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingTierWhereUniqueInput } from './csp-housing-tier-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingTierCreateWithoutCellsInput } from './csp-housing-tier-create-without-cells.input';

@InputType()
export class CspHousingTierCreateOrConnectWithoutCellsInput {

    @Field(() => CspHousingTierWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingTierWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>;

    @Field(() => CspHousingTierCreateWithoutCellsInput, {nullable:false})
    @Type(() => CspHousingTierCreateWithoutCellsInput)
    create!: CspHousingTierCreateWithoutCellsInput;
}
