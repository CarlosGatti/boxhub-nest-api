import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventCreateManyActorInput } from './csp-porter-assignment-event-create-many-actor.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterAssignmentEventCreateManyActorInputEnvelope {

    @Field(() => [CspPorterAssignmentEventCreateManyActorInput], {nullable:false})
    @Type(() => CspPorterAssignmentEventCreateManyActorInput)
    data!: Array<CspPorterAssignmentEventCreateManyActorInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
