import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierCreateWithoutCellsInput } from './csp-housing-tier-create-without-cells.input';
import { Type } from 'class-transformer';
import { CspHousingTierCreateOrConnectWithoutCellsInput } from './csp-housing-tier-create-or-connect-without-cells.input';
import { CspHousingTierUpsertWithoutCellsInput } from './csp-housing-tier-upsert-without-cells.input';
import { Prisma } from '@prisma/client';
import { CspHousingTierWhereUniqueInput } from './csp-housing-tier-where-unique.input';
import { CspHousingTierUpdateToOneWithWhereWithoutCellsInput } from './csp-housing-tier-update-to-one-with-where-without-cells.input';

@InputType()
export class CspHousingTierUpdateOneRequiredWithoutCellsNestedInput {

    @Field(() => CspHousingTierCreateWithoutCellsInput, {nullable:true})
    @Type(() => CspHousingTierCreateWithoutCellsInput)
    create?: CspHousingTierCreateWithoutCellsInput;

    @Field(() => CspHousingTierCreateOrConnectWithoutCellsInput, {nullable:true})
    @Type(() => CspHousingTierCreateOrConnectWithoutCellsInput)
    connectOrCreate?: CspHousingTierCreateOrConnectWithoutCellsInput;

    @Field(() => CspHousingTierUpsertWithoutCellsInput, {nullable:true})
    @Type(() => CspHousingTierUpsertWithoutCellsInput)
    upsert?: CspHousingTierUpsertWithoutCellsInput;

    @Field(() => CspHousingTierWhereUniqueInput, {nullable:true})
    @Type(() => CspHousingTierWhereUniqueInput)
    connect?: Prisma.AtLeast<CspHousingTierWhereUniqueInput, 'id' | 'dayroomId_code'>;

    @Field(() => CspHousingTierUpdateToOneWithWhereWithoutCellsInput, {nullable:true})
    @Type(() => CspHousingTierUpdateToOneWithWhereWithoutCellsInput)
    update?: CspHousingTierUpdateToOneWithWhereWithoutCellsInput;
}
