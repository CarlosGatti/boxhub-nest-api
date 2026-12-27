import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingCellCreateNestedOneWithoutAssignmentsInput } from '../csp-housing-cell/csp-housing-cell-create-nested-one-without-assignments.input';
import { UserCreateNestedOneWithoutCspHousingAssignmentsVerifiedInput } from '../user/user-create-nested-one-without-csp-housing-assignments-verified.input';
import { Type } from 'class-transformer';

@InputType()
export class CspHousingAssignmentCreateWithoutInmateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Date, {nullable:false})
    startedAt!: Date | string;

    @Field(() => Date, {nullable:true})
    endedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    verifiedAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspHousingCellCreateNestedOneWithoutAssignmentsInput, {nullable:false})
    cell!: CspHousingCellCreateNestedOneWithoutAssignmentsInput;

    @Field(() => UserCreateNestedOneWithoutCspHousingAssignmentsVerifiedInput, {nullable:true})
    @Type(() => UserCreateNestedOneWithoutCspHousingAssignmentsVerifiedInput)
    verifiedBy?: UserCreateNestedOneWithoutCspHousingAssignmentsVerifiedInput;
}
