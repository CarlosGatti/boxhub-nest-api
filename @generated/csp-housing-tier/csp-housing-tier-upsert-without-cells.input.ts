import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierUpdateWithoutCellsInput } from './csp-housing-tier-update-without-cells.input';
import { Type } from 'class-transformer';
import { CspHousingTierCreateWithoutCellsInput } from './csp-housing-tier-create-without-cells.input';
import { CspHousingTierWhereInput } from './csp-housing-tier-where.input';

@InputType()
export class CspHousingTierUpsertWithoutCellsInput {

    @Field(() => CspHousingTierUpdateWithoutCellsInput, {nullable:false})
    @Type(() => CspHousingTierUpdateWithoutCellsInput)
    update!: CspHousingTierUpdateWithoutCellsInput;

    @Field(() => CspHousingTierCreateWithoutCellsInput, {nullable:false})
    @Type(() => CspHousingTierCreateWithoutCellsInput)
    create!: CspHousingTierCreateWithoutCellsInput;

    @Field(() => CspHousingTierWhereInput, {nullable:true})
    @Type(() => CspHousingTierWhereInput)
    where?: CspHousingTierWhereInput;
}
