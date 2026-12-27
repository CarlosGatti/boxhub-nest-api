import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateCreateNestedOneWithoutAssignmentsInput } from '../csp-inmate/csp-inmate-create-nested-one-without-assignments.input';
import { CspHousingCellCreateNestedOneWithoutAssignmentsInput } from '../csp-housing-cell/csp-housing-cell-create-nested-one-without-assignments.input';
import { UserCreateNestedOneWithoutCspHousingAssignmentsVerifiedInput } from '../user/user-create-nested-one-without-csp-housing-assignments-verified.input';
import { Type } from 'class-transformer';

@InputType()
export class CspHousingAssignmentCreateInput {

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

    @Field(() => CspInmateCreateNestedOneWithoutAssignmentsInput, {nullable:false})
    inmate!: CspInmateCreateNestedOneWithoutAssignmentsInput;

    @Field(() => CspHousingCellCreateNestedOneWithoutAssignmentsInput, {nullable:false})
    cell!: CspHousingCellCreateNestedOneWithoutAssignmentsInput;

    @Field(() => UserCreateNestedOneWithoutCspHousingAssignmentsVerifiedInput, {nullable:true})
    @Type(() => UserCreateNestedOneWithoutCspHousingAssignmentsVerifiedInput)
    verifiedBy?: UserCreateNestedOneWithoutCspHousingAssignmentsVerifiedInput;
}
