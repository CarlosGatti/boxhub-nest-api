import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateWhereInput } from './csp-inmate-where.input';
import { Type } from 'class-transformer';
import { CspInmateUpdateWithoutAssignmentsInput } from './csp-inmate-update-without-assignments.input';

@InputType()
export class CspInmateUpdateToOneWithWhereWithoutAssignmentsInput {

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;

    @Field(() => CspInmateUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspInmateUpdateWithoutAssignmentsInput)
    data!: CspInmateUpdateWithoutAssignmentsInput;
}
