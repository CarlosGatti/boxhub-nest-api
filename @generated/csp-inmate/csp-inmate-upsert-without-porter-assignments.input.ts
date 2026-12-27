import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateUpdateWithoutPorterAssignmentsInput } from './csp-inmate-update-without-porter-assignments.input';
import { Type } from 'class-transformer';
import { CspInmateCreateWithoutPorterAssignmentsInput } from './csp-inmate-create-without-porter-assignments.input';
import { CspInmateWhereInput } from './csp-inmate-where.input';

@InputType()
export class CspInmateUpsertWithoutPorterAssignmentsInput {

    @Field(() => CspInmateUpdateWithoutPorterAssignmentsInput, {nullable:false})
    @Type(() => CspInmateUpdateWithoutPorterAssignmentsInput)
    update!: CspInmateUpdateWithoutPorterAssignmentsInput;

    @Field(() => CspInmateCreateWithoutPorterAssignmentsInput, {nullable:false})
    @Type(() => CspInmateCreateWithoutPorterAssignmentsInput)
    create!: CspInmateCreateWithoutPorterAssignmentsInput;

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;
}
