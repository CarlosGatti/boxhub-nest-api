import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionWhereInput } from './csp-porter-position-where.input';
import { Type } from 'class-transformer';
import { CspPorterPositionUpdateWithoutAssignmentsInput } from './csp-porter-position-update-without-assignments.input';

@InputType()
export class CspPorterPositionUpdateToOneWithWhereWithoutAssignmentsInput {

    @Field(() => CspPorterPositionWhereInput, {nullable:true})
    @Type(() => CspPorterPositionWhereInput)
    where?: CspPorterPositionWhereInput;

    @Field(() => CspPorterPositionUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspPorterPositionUpdateWithoutAssignmentsInput)
    data!: CspPorterPositionUpdateWithoutAssignmentsInput;
}
