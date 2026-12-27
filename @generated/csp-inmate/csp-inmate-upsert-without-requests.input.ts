import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateUpdateWithoutRequestsInput } from './csp-inmate-update-without-requests.input';
import { Type } from 'class-transformer';
import { CspInmateCreateWithoutRequestsInput } from './csp-inmate-create-without-requests.input';
import { CspInmateWhereInput } from './csp-inmate-where.input';

@InputType()
export class CspInmateUpsertWithoutRequestsInput {

    @Field(() => CspInmateUpdateWithoutRequestsInput, {nullable:false})
    @Type(() => CspInmateUpdateWithoutRequestsInput)
    update!: CspInmateUpdateWithoutRequestsInput;

    @Field(() => CspInmateCreateWithoutRequestsInput, {nullable:false})
    @Type(() => CspInmateCreateWithoutRequestsInput)
    create!: CspInmateCreateWithoutRequestsInput;

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;
}
