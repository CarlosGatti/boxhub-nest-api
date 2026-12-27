import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingAssignmentUncheckedCreateNestedManyWithoutCellInput } from '../csp-housing-assignment/csp-housing-assignment-unchecked-create-nested-many-without-cell.input';

@InputType()
export class CspHousingCellUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    tierId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:true})
    capacity?: number;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => CspHousingAssignmentUncheckedCreateNestedManyWithoutCellInput, {nullable:true})
    assignments?: CspHousingAssignmentUncheckedCreateNestedManyWithoutCellInput;
}
