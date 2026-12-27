import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspPorterAssignmentUncheckedCreateNestedManyWithoutPositionInput } from '../csp-porter-assignment/csp-porter-assignment-unchecked-create-nested-many-without-position.input';

@InputType()
export class CspPorterPositionUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => String, {nullable:true})
    description?: string;

    @Field(() => String, {nullable:true})
    administrativeAreaId?: string;

    @Field(() => Int, {nullable:true})
    maxActiveAssignments?: number;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => CspPorterAssignmentUncheckedCreateNestedManyWithoutPositionInput, {nullable:true})
    assignments?: CspPorterAssignmentUncheckedCreateNestedManyWithoutPositionInput;
}
