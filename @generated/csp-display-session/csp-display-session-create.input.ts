import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayProfileCreateNestedOneWithoutSessionsInput } from '../csp-display-profile/csp-display-profile-create-nested-one-without-sessions.input';

@InputType()
export class CspDisplaySessionCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    tokenHash!: string;

    @Field(() => Date, {nullable:false})
    expiresAt!: Date | string;

    @Field(() => Date, {nullable:true})
    revokedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    lastSyncAt?: Date | string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => CspDisplayProfileCreateNestedOneWithoutSessionsInput, {nullable:false})
    profile!: CspDisplayProfileCreateNestedOneWithoutSessionsInput;
}
