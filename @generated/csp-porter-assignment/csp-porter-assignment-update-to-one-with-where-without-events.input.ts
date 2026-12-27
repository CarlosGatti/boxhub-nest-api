import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentWhereInput } from './csp-porter-assignment-where.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentUpdateWithoutEventsInput } from './csp-porter-assignment-update-without-events.input';

@InputType()
export class CspPorterAssignmentUpdateToOneWithWhereWithoutEventsInput {

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereInput)
    where?: CspPorterAssignmentWhereInput;

    @Field(() => CspPorterAssignmentUpdateWithoutEventsInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateWithoutEventsInput)
    data!: CspPorterAssignmentUpdateWithoutEventsInput;
}
