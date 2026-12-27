import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateUpdateWithoutAssignmentsInput } from './csp-inmate-update-without-assignments.input';
import { Type } from 'class-transformer';
import { CspInmateCreateWithoutAssignmentsInput } from './csp-inmate-create-without-assignments.input';
import { CspInmateWhereInput } from './csp-inmate-where.input';

@InputType()
export class CspInmateUpsertWithoutAssignmentsInput {

    @Field(() => CspInmateUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspInmateUpdateWithoutAssignmentsInput)
    update!: CspInmateUpdateWithoutAssignmentsInput;

    @Field(() => CspInmateCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspInmateCreateWithoutAssignmentsInput)
    create!: CspInmateCreateWithoutAssignmentsInput;

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;
}
