import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingTierCreateNestedOneWithoutCellsInput } from '../csp-housing-tier/csp-housing-tier-create-nested-one-without-cells.input';
import { CspHousingAssignmentCreateNestedManyWithoutCellInput } from '../csp-housing-assignment/csp-housing-assignment-create-nested-many-without-cell.input';

@InputType()
export class CspHousingCellCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:true})
    capacity?: number;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => CspHousingTierCreateNestedOneWithoutCellsInput, {nullable:false})
    tier!: CspHousingTierCreateNestedOneWithoutCellsInput;

    @Field(() => CspHousingAssignmentCreateNestedManyWithoutCellInput, {nullable:true})
    assignments?: CspHousingAssignmentCreateNestedManyWithoutCellInput;
}
