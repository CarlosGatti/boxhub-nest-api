import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateWhereInput } from './csp-inmate-where.input';
import { Type } from 'class-transformer';
import { CspInmateUpdateWithoutPorterAssignmentsInput } from './csp-inmate-update-without-porter-assignments.input';

@InputType()
export class CspInmateUpdateToOneWithWhereWithoutPorterAssignmentsInput {

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;

    @Field(() => CspInmateUpdateWithoutPorterAssignmentsInput, {nullable:false})
    @Type(() => CspInmateUpdateWithoutPorterAssignmentsInput)
    data!: CspInmateUpdateWithoutPorterAssignmentsInput;
}
