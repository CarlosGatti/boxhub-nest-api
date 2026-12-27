import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierWhereInput } from './csp-housing-tier-where.input';
import { Type } from 'class-transformer';
import { CspHousingTierUpdateWithoutCellsInput } from './csp-housing-tier-update-without-cells.input';

@InputType()
export class CspHousingTierUpdateToOneWithWhereWithoutCellsInput {

    @Field(() => CspHousingTierWhereInput, {nullable:true})
    @Type(() => CspHousingTierWhereInput)
    where?: CspHousingTierWhereInput;

    @Field(() => CspHousingTierUpdateWithoutCellsInput, {nullable:false})
    @Type(() => CspHousingTierUpdateWithoutCellsInput)
    data!: CspHousingTierUpdateWithoutCellsInput;
}
