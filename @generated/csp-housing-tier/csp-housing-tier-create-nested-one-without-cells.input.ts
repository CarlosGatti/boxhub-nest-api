import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierCreateWithoutCellsInput } from './csp-housing-tier-create-without-cells.input';
import { Type } from 'class-transformer';
import { CspHousingTierCreateOrConnectWithoutCellsInput } from './csp-housing-tier-create-or-connect-without-cells.input';
import { Prisma } from '@prisma/client';
import { CspHousingTierWhereUniqueInput } from './csp-housing-tier-where-unique.input';

@InputType()
export class CspHousingTierCreateNestedOneWithoutCellsInput {

    @Field(() => CspHousingTierCreateWithoutCellsInput, {nullable:true})
    @Type(() => CspHousingTierCreateWithoutCellsInput)
    create?: CspHousingTierCreateWithoutCellsInput;

    @Field(() => CspHousingTierCreateOrConnectWithoutCellsInput, {nullable:true})
    @Type(() => CspHousingTierCreateOrConnectWithoutCellsInput)
    connectOrCreate?: CspHousingTierCreateOrConnectWithoutCellsInput;

    @Field(() => CspHousingTierWhereUniqueInput, {nullable:true})
    @Type(() => CspHousingTierWhereUniqueInput)
    connect?: Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>;
}
