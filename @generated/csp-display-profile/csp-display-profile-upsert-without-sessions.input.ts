import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayProfileUpdateWithoutSessionsInput } from './csp-display-profile-update-without-sessions.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileCreateWithoutSessionsInput } from './csp-display-profile-create-without-sessions.input';
import { CspDisplayProfileWhereInput } from './csp-display-profile-where.input';

@InputType()
export class CspDisplayProfileUpsertWithoutSessionsInput {

    @Field(() => CspDisplayProfileUpdateWithoutSessionsInput, {nullable:false})
    @Type(() => CspDisplayProfileUpdateWithoutSessionsInput)
    update!: CspDisplayProfileUpdateWithoutSessionsInput;

    @Field(() => CspDisplayProfileCreateWithoutSessionsInput, {nullable:false})
    @Type(() => CspDisplayProfileCreateWithoutSessionsInput)
    create!: CspDisplayProfileCreateWithoutSessionsInput;

    @Field(() => CspDisplayProfileWhereInput, {nullable:true})
    @Type(() => CspDisplayProfileWhereInput)
    where?: CspDisplayProfileWhereInput;
}
