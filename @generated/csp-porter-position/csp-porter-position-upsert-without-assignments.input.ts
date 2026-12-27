import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionUpdateWithoutAssignmentsInput } from './csp-porter-position-update-without-assignments.input';
import { Type } from 'class-transformer';
import { CspPorterPositionCreateWithoutAssignmentsInput } from './csp-porter-position-create-without-assignments.input';
import { CspPorterPositionWhereInput } from './csp-porter-position-where.input';

@InputType()
export class CspPorterPositionUpsertWithoutAssignmentsInput {

    @Field(() => CspPorterPositionUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspPorterPositionUpdateWithoutAssignmentsInput)
    update!: CspPorterPositionUpdateWithoutAssignmentsInput;

    @Field(() => CspPorterPositionCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspPorterPositionCreateWithoutAssignmentsInput)
    create!: CspPorterPositionCreateWithoutAssignmentsInput;

    @Field(() => CspPorterPositionWhereInput, {nullable:true})
    @Type(() => CspPorterPositionWhereInput)
    where?: CspPorterPositionWhereInput;
}
