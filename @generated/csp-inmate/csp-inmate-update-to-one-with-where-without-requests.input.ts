import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateWhereInput } from './csp-inmate-where.input';
import { Type } from 'class-transformer';
import { CspInmateUpdateWithoutRequestsInput } from './csp-inmate-update-without-requests.input';

@InputType()
export class CspInmateUpdateToOneWithWhereWithoutRequestsInput {

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;

    @Field(() => CspInmateUpdateWithoutRequestsInput, {nullable:false})
    @Type(() => CspInmateUpdateWithoutRequestsInput)
    data!: CspInmateUpdateWithoutRequestsInput;
}
