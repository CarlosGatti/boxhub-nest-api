import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayProfileWhereInput } from './csp-display-profile-where.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileUpdateWithoutSessionsInput } from './csp-display-profile-update-without-sessions.input';

@InputType()
export class CspDisplayProfileUpdateToOneWithWhereWithoutSessionsInput {

    @Field(() => CspDisplayProfileWhereInput, {nullable:true})
    @Type(() => CspDisplayProfileWhereInput)
    where?: CspDisplayProfileWhereInput;

    @Field(() => CspDisplayProfileUpdateWithoutSessionsInput, {nullable:false})
    @Type(() => CspDisplayProfileUpdateWithoutSessionsInput)
    data!: CspDisplayProfileUpdateWithoutSessionsInput;
}
