import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspShiftHandoffsAcknowledgedInput } from './user-update-without-csp-shift-handoffs-acknowledged.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspShiftHandoffsAcknowledgedInput } from './user-create-without-csp-shift-handoffs-acknowledged.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspShiftHandoffsAcknowledgedInput {

    @Field(() => UserUpdateWithoutCspShiftHandoffsAcknowledgedInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspShiftHandoffsAcknowledgedInput)
    update!: UserUpdateWithoutCspShiftHandoffsAcknowledgedInput;

    @Field(() => UserCreateWithoutCspShiftHandoffsAcknowledgedInput, {nullable:false})
    @Type(() => UserCreateWithoutCspShiftHandoffsAcknowledgedInput)
    create!: UserCreateWithoutCspShiftHandoffsAcknowledgedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
