import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentUpdateWithoutEventsInput } from './csp-porter-assignment-update-without-events.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateWithoutEventsInput } from './csp-porter-assignment-create-without-events.input';
import { CspPorterAssignmentWhereInput } from './csp-porter-assignment-where.input';

@InputType()
export class CspPorterAssignmentUpsertWithoutEventsInput {

    @Field(() => CspPorterAssignmentUpdateWithoutEventsInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateWithoutEventsInput)
    update!: CspPorterAssignmentUpdateWithoutEventsInput;

    @Field(() => CspPorterAssignmentCreateWithoutEventsInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutEventsInput)
    create!: CspPorterAssignmentCreateWithoutEventsInput;

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereInput)
    where?: CspPorterAssignmentWhereInput;
}
