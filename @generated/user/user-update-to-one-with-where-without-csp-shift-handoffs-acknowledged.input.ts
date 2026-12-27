import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspShiftHandoffsAcknowledgedInput } from './user-update-without-csp-shift-handoffs-acknowledged.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspShiftHandoffsAcknowledgedInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspShiftHandoffsAcknowledgedInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspShiftHandoffsAcknowledgedInput)
    data!: UserUpdateWithoutCspShiftHandoffsAcknowledgedInput;
}
